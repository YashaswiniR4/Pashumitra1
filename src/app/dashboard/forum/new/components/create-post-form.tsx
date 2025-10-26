
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { createPost } from "@/app/dashboard/forum/actions";
import { Loader2, Send } from "lucide-react";
import { useUser } from "@/firebase";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters long.").max(150, "Title is too long."),
  content: z.string().min(20, "Content must be at least 20 characters long."),
  tags: z.string().optional(),
});

export function CreatePostForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      content: "",
      tags: "",
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
        toast({
            variant: "destructive",
            title: "Authentication Error",
            description: "You must be logged in to create a post.",
        });
        return;
    }

    const postData = {
        ...values,
        authorId: user.uid,
        authorName: user.email || 'Anonymous', // Use email as name, or a fallback
        tags: values.tags ? values.tags.split(',').map(tag => tag.trim()).filter(Boolean) : [],
    };
    
    try {
      await createPost(postData);
      toast({
        title: "Post Created!",
        description: "Your post has been successfully added to the forum.",
      });
      router.push("/dashboard/forum");
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Something went wrong.",
        description: "Your post could not be created. Please try again.",
      });
    }
  }

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="pt-6 space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Post Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., How to spot early signs of Mastitis?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Question or Story</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe the issue in detail. What are the symptoms? What have you tried so far?"
                      className="min-h-[200px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="tags"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tags</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., cows, mastitis, feeding (comma-separated)" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isSubmitting || isUserLoading}>
                {isSubmitting ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                    </>
                ) : (
                    <>
                        <Send className="mr-2 h-4 w-4" />
                        Submit Post
                    </>
                )}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}

