
'use client';

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, MessageSquare, ThumbsUp, Loader2 } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection } from "firebase/firestore";
import { formatDistanceToNow } from 'date-fns';

export default function ForumPage() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const forumPostsQuery = useMemoFirebase(() => {
    // Only fetch posts if the user is loaded and authenticated
    if (!firestore || isUserLoading || !user) return null;
    return collection(firestore, 'forumPosts');
  }, [firestore, user, isUserLoading]);

  const { data: forumPosts, isLoading } = useCollection(forumPostsQuery);

  return (
    <>
      <PageHeader
        title="Community Forum"
        description="Ask questions, share knowledge, and connect with other farmers."
      >
        <Button asChild>
          <Link href="/dashboard/forum/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create New Post
          </Link>
        </Button>
      </PageHeader>
      
      {(isLoading || isUserLoading) && (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {!(isLoading || isUserLoading) && forumPosts?.length === 0 && (
        <Card className="flex flex-col items-center justify-center p-12 text-center">
            <CardTitle>No Posts Yet</CardTitle>
            <CardDescription className="mt-2">Be the first to start a conversation!</CardDescription>
        </Card>
      )}

      <div className="space-y-6">
        {!isUserLoading && forumPosts?.map((post: any) => (
          <Link href={`/dashboard/forum/${post.id}`} key={post.id} className="block group">
            <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1.5">
                            <CardTitle className="group-hover:text-primary transition-colors">{post.title}</CardTitle>
                            <CardDescription className="flex items-center gap-2 text-xs">
                                <Avatar className="h-6 w-6">
                                    <AvatarImage src={`https://picsum.photos/seed/${post.authorId}/100/100`} alt={post.authorName} data-ai-hint="farmer portrait" />
                                    <AvatarFallback>{post.authorName?.charAt(0) || 'U'}</AvatarFallback>
                                </Avatar>
                                <span>
                                    Posted by {post.authorName || 'Anonymous'} &middot; {post.createdAt ? formatDistanceToNow(post.createdAt.toDate(), { addSuffix: true }) : 'just now'}
                                </span>
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">{post.content}</p>
                </CardContent>
                <CardFooter className="text-sm text-muted-foreground gap-4">
                    <div className="flex items-center gap-1">
                        <MessageSquare className="h-4 w-4" />
                        <span>{post.replyCount || 0} Replies</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <ThumbsUp className="h-4 w-4" />
                        <span>{post.likes || 0} Likes</span>
                    </div>
                </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
