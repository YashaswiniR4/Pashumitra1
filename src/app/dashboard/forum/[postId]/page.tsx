
'use client';

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useDoc, useFirestore, useUser, useMemoFirebase, useCollection } from "@/firebase";
import { collection, doc } from "firebase/firestore";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from 'date-fns';
import { Loader2, ChevronLeft, ThumbsUp, MessageSquare, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useForm, useFormState } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createReply } from "../actions";
import { toast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";

const replySchema = z.object({
  content: z.string().min(1, "Reply cannot be empty.").max(2000, "Reply is too long."),
});

function ReplyForm({ postId, user }: { postId: string, user: any }) {
    const form = useForm<z.infer<typeof replySchema>>({
        resolver: zodResolver(replySchema),
        defaultValues: {
            content: "",
        },
    });
    const { isSubmitting } = form.formState;

    async function onSubmit(values: z.infer<typeof replySchema>) {
        if (!user) {
            toast({ variant: "destructive", title: "You must be logged in to reply."});
            return;
        }
        try {
            await createReply({
                postId,
                ...values,
                authorId: user.uid,
                authorName: user.email || "Anonymous",
            });
            form.reset();
            toast({ title: "Reply posted!" });
        } catch (error) {
            toast({ variant: "destructive", title: "Failed to post reply."});
        }
    }

    return (
        <Card>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardHeader>
                        <CardTitle>Leave a Reply</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <FormField
                            control={form.control}
                            name="content"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Textarea placeholder="Write your reply here..." className="min-h-[120px]" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                            Post Reply
                        </Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    );
}

function RepliesList({ postRef }: { postRef: any }) {
    const repliesQuery = useMemoFirebase(() => {
        if (!postRef) return null;
        return collection(postRef, 'replies');
    }, [postRef]);
    const { data: replies, isLoading } = useCollection(repliesQuery);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center p-8">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
        );
    }
    
    if (!replies || replies.length === 0) {
        return (
            <Card>
                <CardContent className="pt-6">
                    <p className="text-muted-foreground text-center">No replies yet. Be the first to respond!</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            {replies.map((reply: any, index) => (
                <Card key={reply.id} className="overflow-hidden">
                    <CardHeader className="flex flex-row items-start gap-4 bg-muted/50 p-4">
                        <Avatar className="h-10 w-10 border">
                            <AvatarImage src={`https://picsum.photos/seed/${reply.authorId}/100/100`} alt={reply.authorName} data-ai-hint="farmer portrait" />
                            <AvatarFallback>{reply.authorName?.charAt(0) || 'U'}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold">{reply.authorName}</p>
                            <p className="text-xs text-muted-foreground">
                                {reply.createdAt ? format(reply.createdAt.toDate(), "MMM d, yyyy 'at' h:mm a") : 'just now'}
                            </p>
                        </div>
                    </CardHeader>
                    <CardContent className="p-4">
                        <p className="text-sm whitespace-pre-wrap">{reply.content}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}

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
        <div className="text-center py-12">
            <h1 className="text-2xl font-bold">Post not found</h1>
            <p className="text-muted-foreground mt-2">This post may have been deleted.</p>
            <Button asChild variant="link" className="mt-4">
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
                    <Avatar className="h-12 w-12 border">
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
                <div className="flex items-center gap-4 text-muted-foreground pt-4">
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
        <div className="space-y-4">
            <h2 className="text-2xl font-bold">Replies</h2>
            <RepliesList postRef={postRef} />
        </div>


        {/* Add Reply Form */}
        {user && (
            <ReplyForm postId={postId} user={user} />
        )}
      </div>
    </>
  );
}
