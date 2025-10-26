
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { PageHeader } from "@/components/page-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye } from 'lucide-react';

const historyData = [
  {
    id: "scan_001",
    date: "2024-07-15",
    image: PlaceHolderImages.find(p => p.id === 'cow-1'),
    animalType: "Cow",
    prediction: "Lumpy Skin Disease",
    confidence: 0.89,
  },
  {
    id: "scan_002",
    date: "2024-07-12",
    image: PlaceHolderImages.find(p => p.id === 'sick-goat-1'),
    animalType: "Goat",
    prediction: "Orf Virus",
    confidence: 0.76,
  },
  {
    id: "scan_003",
    date: "2024-07-10",
    image: PlaceHolderImages.find(p => p.id === 'sheep-1'),
    animalType: "Sheep",
    prediction: "Foot Rot",
    confidence: 0.95,
  },
  {
    id: "scan_004",
    date: "2024-07-05",
    image: PlaceHolderImages.find(p => p.id === 'cow-with-calf'),
    animalType: "Cow",
    prediction: "Mastitis",
    confidence: 0.82,
  },
  {
    id: "scan_005",
    date: "2024-06-28",
    image: PlaceHolderImages.find(p => p.id === 'cow-2'),
    animalType: "Cow",
    prediction: "Pinkeye",
    confidence: 0.91,
  },
];

const getConfidenceBadgeVariant = (confidence: number) => {
  if (confidence > 0.9) return "default";
  if (confidence > 0.75) return "secondary";
  return "destructive";
};

export default function HistoryPage() {
  return (
    <>
      <PageHeader
        title="Health History"
        description="Review past health scans and diagnoses for your livestock."
      />
      <Card>
        <CardHeader>
            <CardTitle>Scan Records</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden sm:table-cell">Image</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Animal</TableHead>
                <TableHead>AI Prediction</TableHead>
                <TableHead className="text-right">Confidence</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {historyData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="hidden sm:table-cell">
                    {item.image && (
                        <Image
                        src={item.image.imageUrl}
                        alt={item.image.description}
                        width={80}
                        height={60}
                        className="rounded-md object-cover"
                        data-ai-hint={item.image.imageHint}
                        />
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{item.date}</TableCell>
                  <TableCell>{item.animalType}</TableCell>
                  <TableCell>{item.prediction}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={getConfidenceBadgeVariant(item.confidence)}>
                      {(item.confidence * 100).toFixed(0)}%
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="ghost" size="icon">
                      <Link href={`/dashboard/history/${item.id}`}>
                        <Eye className="h-4 w-4" />
                        <span className="sr-only">View Details</span>
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
