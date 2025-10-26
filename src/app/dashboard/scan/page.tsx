
import { PageHeader } from "@/components/page-header";
import DiseaseScanForm from "./components/disease-scan-form";

export default function ScanPage() {
  return (
    <>
      <PageHeader
        title="Scan Animal for Diseases"
        description="Upload a photo of your livestock to get an AI-powered health analysis."
      />
      <div className="max-w-2xl mx-auto">
        <DiseaseScanForm />
      </div>
    </>
  );
}
