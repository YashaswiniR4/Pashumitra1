
import { PageHeader } from "@/components/page-header";
import { CreatePostForm } from "./components/create-post-form";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function NewPostPage() {
  return (
    <>
      <PageHeader
        title="Create New Post"
        description="Share your question or knowledge with the community."
      >
        <Button asChild variant="outline">
          <Link href="/dashboard/forum">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Forum
          </Link>
        </Button>
      </PageHeader>
      <div className="max-w-3xl mx-auto">
        <CreatePostForm />
      </div>
    </>
  );
}
