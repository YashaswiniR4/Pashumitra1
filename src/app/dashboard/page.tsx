
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { ScanLine, History, MessageCircle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const featureCards = [
  {
    title: "Scan Animal",
    description: "Upload a photo to detect potential diseases in your livestock.",
    href: "/dashboard/scan",
    icon: ScanLine,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    title: "Health History",
    description: "View past scan results and track your animals' health over time.",
    href: "/dashboard/history",
    icon: History,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    title: "Ask Pashu AI",
    description: "Get instant answers to your livestock health questions from our AI assistant.",
    href: "/dashboard/chat",
    icon: MessageCircle,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Welcome back, Farmer!"
        description="Here's a quick overview of your livestock health assistant."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featureCards.map((card) => (
          <Link href={card.href} key={card.title} className="group">
            <Card className="h-full transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-semibold tracking-tight">
                  {card.title}
                </CardTitle>
                <div className={cn("p-2 rounded-md", card.bgColor)}>
                  <card.icon className={cn("h-6 w-6", card.color)} />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {card.description}
                </p>
                <div className="flex items-center text-primary font-medium text-sm mt-4">
                  <span>Go to {card.title}</span>
                  <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
