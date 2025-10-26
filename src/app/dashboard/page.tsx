
'use client';

import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Eye, Activity, Target, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { AccuracyChart } from "./components/accuracy-chart";
import { DiseaseChart } from "./components/disease-chart";
import { useLanguage } from "@/context/language-context";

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
];

const getConfidenceBadgeVariant = (confidence: number) => {
  if (confidence > 0.9) return "default";
  if (confidence > 0.75) return "secondary";
  return "destructive";
};

export default function DashboardPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        title={t('dashboard')}
        description={t('dashboardDescription')}
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{t('totalScans')}</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">120</div>
            <p className="text-xs text-muted-foreground">{t('fromLastMonth')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{t('aiAccuracy')}</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">{t('basedOnUserFeedback')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{t('commonAilments')}</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Lumpy Skin</div>
            <p className="text-xs text-muted-foreground">{t('mostDetectedDisease')}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 mb-6">
        <div className="lg:col-span-3">
          <AccuracyChart />
        </div>
        <div className="lg:col-span-2">
          <DiseaseChart />
        </div>
      </div>
      
       <Card>
        <CardHeader>
            <CardTitle>{t('recentHealthHistory')}</CardTitle>
            <CardDescription>{t('recentScansDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden sm:table-cell">{t('image')}</TableHead>
                <TableHead>{t('date')}</TableHead>
                <TableHead>{t('animal')}</TableHead>
                <TableHead>{t('aiPrediction')}</TableHead>
                <TableHead className="text-right">{t('confidence')}</TableHead>
                <TableHead className="text-right">{t('actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {historyData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      src={item.image?.imageUrl || "https://picsum.photos/seed/placeholder/80/60"}
                      alt={item.image?.description || "Animal image"}
                      width={80}
                      height={60}
                      className="rounded-md object-cover"
                      data-ai-hint={item.image?.imageHint || "animal"}
                    />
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
                        <span className="sr-only">{t('viewDetails')}</span>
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
