
import { PageHeader } from "@/components/page-header";
import { RecommendationsForm } from "./components/recommendations-form";

export default function RecommendationsPage() {
  return (
    <>
      <PageHeader
        title="AI Recommendations"
        description="Get personalized advice for preventative care and best practices in livestock management."
      />
       <div className="max-w-2xl mx-auto">
        <RecommendationsForm />
      </div>
    </>
  );
}
