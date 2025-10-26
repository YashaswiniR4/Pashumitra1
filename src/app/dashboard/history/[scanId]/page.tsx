
import Image from "next/image";
import { notFound } from "next/navigation";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const historyData = [
  {
    id: "scan_001",
    date: "2024-07-15",
    image: PlaceHolderImages.find(p => p.id === 'cow-1'),
    animalType: "Cow",
    predictions: [{ disease: "Lumpy Skin Disease", confidence: 0.89 }, { disease: "Dermatitis", confidence: 0.72 }],
  },
  {
    id: "scan_002",
    date: "2024-07-12",
    image: PlaceHolderImages.find(p => p.id === 'sick-goat-1'),
    animalType: "Goat",
    predictions: [{ disease: "Orf Virus", confidence: 0.76 }],
  },
  {
    id: "scan_003",
    date: "2024-07-10",
    image: PlaceHolderImages.find(p => p.id === 'sheep-1'),
    animalType: "Sheep",
    predictions: [{ disease: "Foot Rot", confidence: 0.95 }],
  },
  {
    id: "scan_004",
    date: "2024-07-05",
    image: PlaceHolderImages.find(p => p.id === 'cow-with-calf'),
    animalType: "Cow",
    predictions: [{ disease: "Mastitis", confidence: 0.82 }],
  },
  {
    id: "scan_005",
    date: "2024-06-28",
    image: PlaceHolderImages.find(p => p.id === 'cow-2'),
    animalType: "Cow",
    predictions: [{ disease: "Pinkeye", confidence: 0.91 }],
  },
];

export default function ScanDetailPage({ params }: { params: { scanId: string } }) {
  const scan = historyData.find(item => item.id === params.scanId);

  if (!scan || !scan.image) {
    notFound();
  }

  return (
    <>
      <PageHeader
        title={`Scan Details: ${scan.id}`}
        description={`Analysis from ${scan.date} for a ${scan.animalType}.`}
      >
        <Button asChild variant="outline">
            <Link href="/dashboard/history">Back to History</Link>
        </Button>
      </PageHeader>
      
      <div className="grid gap-6 md:grid-cols-5">
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Scanned Image</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="aspect-video relative">
                        <Image
                            src={scan.image.imageUrl}
                            alt={scan.image.description}
                            fill
                            className="rounded-md object-cover"
                            data-ai-hint={scan.image.imageHint}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-3">
            <Card>
                <CardHeader>
                    <CardTitle>AI Analysis Results</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {scan.predictions.map((prediction, index) => {
                        const confidenceLevel = Math.round(prediction.confidence * 100);
                        return (
                            <div key={index} className="p-4 border rounded-lg bg-background">
                                <h3 className="font-medium">Predicted Disease</h3>
                                <p className="text-lg font-semibold text-primary">{prediction.disease}</p>
                                <div className="mt-2">
                                    <h3 className="font-medium mb-1 text-sm">Confidence Score</h3>
                                    <div className="flex items-center gap-2">
                                        <Progress value={confidenceLevel} className="w-[80%]" />
                                        <span className="font-mono text-sm font-medium">{confidenceLevel}%</span>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                     <Alert>
                        <Stethoscope className="h-4 w-4" />
                        <AlertTitle>Disclaimer</AlertTitle>
                        <AlertDescription>
                            This is an AI-generated prediction. Always consult a qualified veterinarian for an accurate diagnosis.
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
