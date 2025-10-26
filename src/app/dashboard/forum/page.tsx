
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, MessageSquare, ThumbsUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const forumPosts = [
    {
        id: "post_1",
        title: "Goat with strange skin condition, any ideas?",
        author: "Aman Gupta",
        authorAvatar: "https://picsum.photos/seed/aman/100/100",
        timestamp: "2 hours ago",
        replies: 5,
        likes: 12,
        image: PlaceHolderImages.find(p => p.id === 'sick-goat-1'),
        excerpt: "One of my goats has developed this weird, scaly patch on its back. It doesn't seem to be in pain, but it's spreading slowly. Has anyone seen this before? Attaching a picture."
    },
    {
        id: "post_2",
        title: "Best feed for increasing milk yield in cows?",
        author: "Rina Devi",
        authorAvatar: "https://picsum.photos/seed/rina/100/100",
        timestamp: "1 day ago",
        replies: 15,
        likes: 45,
        image: null,
        excerpt: "I'm looking for recommendations on feed supplements to naturally boost milk production for my Holstein cows. What has worked for you all? I'm trying to avoid hormones."
    },
    {
        id: "post_3",
        title: "First signs of Foot Rot in sheep?",
        author: "Sanjay Patel",
        authorAvatar: "https://picsum.photos/seed/sanjay/100/100",
        timestamp: "3 days ago",
        replies: 8,
        likes: 20,
        image: PlaceHolderImages.find(p => p.id === 'sheep-1'),
        excerpt: "The rainy season has just started, and I'm worried about Foot Rot. What are the earliest signs I should be looking for in my sheep? Is it just limping, or are there other clues?"
    }
];


export default function ForumPage() {
  return (
    <>
      <PageHeader
        title="Community Forum"
        description="Ask questions, share knowledge, and connect with other farmers."
      >
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create New Post
        </Button>
      </PageHeader>
      <div className="space-y-6">
        {forumPosts.map((post) => (
          <Link href={`/dashboard/forum/${post.id}`} key={post.id} className="block group">
            <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1.5">
                            <CardTitle className="group-hover:text-primary transition-colors">{post.title}</CardTitle>
                            <CardDescription className="flex items-center gap-2 text-xs">
                                <Avatar className="h-6 w-6">
                                    <AvatarImage src={post.authorAvatar} alt={post.author} data-ai-hint="farmer portrait" />
                                    <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span>Posted by {post.author} &middot; {post.timestamp}</span>
                            </CardDescription>
                        </div>
                         {post.image && (
                            <Image
                                src={post.image.imageUrl}
                                alt={post.image.description}
                                width={120}
                                height={90}
                                className="rounded-md object-cover hidden sm:block"
                                data-ai-hint={post.image.imageHint}
                            />
                        )}
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                </CardContent>
                <CardFooter className="text-sm text-muted-foreground gap-4">
                    <div className="flex items-center gap-1">
                        <MessageSquare className="h-4 w-4" />
                        <span>{post.replies} Replies</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <ThumbsUp className="h-4 w-4" />
                        <span>{post.likes} Likes</span>
                    </div>
                </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
