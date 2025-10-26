
'use client';

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useDoc, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from 'date-fns';
import { Loader2, ChevronLeft, ThumbsUp, MessageSquare, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function ForumPostPage() {
  const params = useParams();
  const postId = params.postId as string;
  const firestore = useFirestore();
  const { user } = useUser();

  const postRef = useMemoFirebase(() => {
    if (!firestore || !postId) return null;
    return doc(firestore, "forumPosts", postId);
  }, [firestore, postId]);
  
  const { data: post, isLoading: isPostLoading } = useDoc(postRef);

  if (isPostLoading) {
    return (
        <div className="flex justify-center items-center h-96">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
    );
  }

  if (!post) {
    return (
        <div className="text-center">
            <h1 className="text-2xl font-bold">Post not found</h1>
            <p className="text-muted-foreground">This post may have been deleted.</p>
            <Button asChild variant="link">
                <Link href="/dashboard/forum">Return to Forum</Link>
            </Button>
        </div>
    );
  }

  return (
    <>
      <PageHeader
        title={post.title}
        description={`Posted by ${post.authorName || 'Anonymous'}`}
      >
        <Button asChild variant="outline">
          <Link href="/dashboard/forum">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Forum
          </Link>
        </Button>
      </PageHeader>
      
      <div className="max-w-4xl mx-auto space-y-8">
        <Card>
            <CardHeader>
                 <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                        <AvatarImage src={`https://picsum.photos/seed/${post.authorId}/100/100`} alt={post.authorName} data-ai-hint="farmer portrait" />
                        <AvatarFallback>{post.authorName?.charAt(0) || 'U'}</AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="text-xl">{post.authorName}</CardTitle>
                        <CardDescription>
                            {post.createdAt ? format(post.createdAt.toDate(), "MMM d, yyyy 'at' h:mm a") : 'just now'}
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="prose max-w-none prose-sm dark:prose-invert">
                <p>{post.content}</p>
            </CardContent>
            <CardFooter className="flex-col items-start gap-4">
                {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag: string) => (
                            <Badge key={tag} variant="secondary">{tag}</Badge>
                        ))}
                    </div>
                )}
                <div className="flex items-center gap-4 text-muted-foreground">
                    <Button variant="ghost" size="sm">
                        <ThumbsUp className="mr-2 h-4 w-4" />
                        Like ({post.likes || 0})
                    </Button>
                    <div className="flex items-center gap-1 text-sm">
                        <MessageSquare className="h-4 w-4" />
                        <span>{post.replyCount || 0} Replies</span>
                    </div>
                </div>
            </CardFooter>
        </Card>

        {/* Replies Section */}
        <h2 className="text-2xl font-bold">Replies</h2>
        <Card>
            <CardContent className="pt-6">
                <p className="text-muted-foreground">No replies yet. Be the first to respond!</p>
            </CardContent>
        </Card>

        {/* Add Reply Form */}
        {user && (
            <Card>
                <CardHeader>
                    <CardTitle>Leave a Reply</CardTitle>
                </CardHeader>
                <CardContent>
                    <form>
                        <Textarea placeholder="Write your reply here..." className="min-h-[120px]" />
                    </form>
                </CardContent>
                <CardFooter>
                    <Button>
                        <Send className="mr-2 h-4 w-4" />
                        Post Reply
                    </Button>
                </CardFooter>
            </Card>
        )}
      </div>
    </>
  );
}
