
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, AlertCircle, XCircle, MessageSquare, Send, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";

export type FeedbackData = {
    rating: "Correct" | "Partially Correct" | "Wrong";
    comment?: string;
};

type FeedbackFormProps = {
  onSubmit: (feedback: FeedbackData) => Promise<void>;
  isSubmitted: boolean;
};

const feedbackOptions = [
  { rating: "Correct", icon: CheckCircle, color: "text-green-500", label: "Correct" },
  { rating: "Partially Correct", icon: AlertCircle, color: "text-yellow-500", label: "Partially Correct" },
  { rating: "Wrong", icon: XCircle, color: "text-red-500", label: "Wrong" },
] as const;


export function FeedbackForm({ onSubmit, isSubmitted }: FeedbackFormProps) {
  const [selectedRating, setSelectedRating] = useState<FeedbackData['rating'] | null>(null);
  const [comment, setComment] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRatingClick = (rating: FeedbackData['rating']) => {
    setSelectedRating(rating);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRating) return;

    setIsLoading(true);
    await onSubmit({
      rating: selectedRating,
      comment: comment,
    });
    setIsLoading(false);
  };
  
  if (isSubmitted) {
    return (
        <Card className="bg-green-50 border border-green-200">
            <CardContent className="pt-6">
                <div className="flex flex-col items-center justify-center text-center text-green-700">
                    <ThumbsUp className="h-12 w-12 mb-4" />
                    <h3 className="text-xl font-semibold">Thank you!</h3>
                    <p className="text-sm">Your feedback helps us improve our AI.</p>
                </div>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Was this prediction helpful?</CardTitle>
        <CardDescription>Your feedback is valuable for improving our AI model.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="flex justify-around gap-2">
            {feedbackOptions.map(({ rating, icon: Icon, color, label }) => (
              <Button
                key={rating}
                type="button"
                variant={selectedRating === rating ? "default" : "outline"}
                className={cn("flex-1 h-16 flex-col gap-1", selectedRating === rating ? '' : color)}
                onClick={() => handleRatingClick(rating)}
              >
                <Icon className="h-6 w-6" />
                <span>{label}</span>
              </Button>
            ))}
          </div>
          {selectedRating && (
            <div className="space-y-2 animate-in fade-in-50 duration-300">
              <label htmlFor="comment" className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <MessageSquare className="h-4 w-4" />
                Optional Comment
              </label>
              <Textarea
                id="comment"
                placeholder="e.g., 'It correctly identified one disease but missed another.'"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </div>
          )}
        </CardContent>
        <CardContent>
          <Button type="submit" className="w-full" disabled={!selectedRating || isLoading}>
            {isLoading ? "Submitting..." : "Submit Feedback"}
            <Send className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </form>
    </Card>
  );
}
