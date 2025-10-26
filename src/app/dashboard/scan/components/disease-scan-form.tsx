
"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { UploadCloud, X, Loader2, Stethoscope, AlertTriangle, MessageSquare, BriefcaseMedical, Video } from "lucide-react";
import type { DetectLivestockDiseaseOutput } from "@/ai/flows/image-based-disease-detection";
import { detectDisease, saveFeedback } from "../actions";
import { FeedbackForm, type FeedbackData } from "./feedback-form";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection } from "firebase/firestore";

export default function DiseaseScanForm() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<DetectLivestockDiseaseOutput & { scanId: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const vetsQuery = useMemoFirebase(() => {
    if (!firestore || isUserLoading || !user) return null;
    return collection(firestore, 'vets');
  }, [firestore, user, isUserLoading]);

  const { data: vets, isLoading: vetsLoading } = useCollection(vetsQuery);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setResult(null);
      setError(null);
      setFeedbackSubmitted(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !preview) return;

    setIsLoading(true);
    setError(null);
    setResult(null);
    setFeedbackSubmitted(false);

    try {
      const scanId = `scan_${Date.now()}`;
      const aiResult = await detectDisease(preview);
      setResult({ ...aiResult, scanId });
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveImage = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    setFeedbackSubmitted(false);
  };
    
  const handleFeedbackSubmit = async (feedbackData: FeedbackData) => {
    if (!result || !user) {
        toast({
            variant: "destructive",
            title: "Authentication Error",
            description: "You must be logged in to submit feedback.",
        });
        return;
    };
    
    try {
      await saveFeedback({
        scanId: result.scanId,
        feedback: feedbackData,
        userId: user.uid,
        imageUrl: preview || '',
        predictions: result.predictions,
      });
      setFeedbackSubmitted(true);
      toast({
        title: "Feedback Submitted",
        description: "Thank you for helping us improve our AI!",
      });
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Could not save your feedback. Please try again.",
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>Upload Photo</CardTitle>
            <CardDescription>Choose a clear photo of the animal's affected area.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {preview ? (
              <div className="relative group w-full aspect-video rounded-lg overflow-hidden border">
                <Image src={preview} alt="Livestock preview" fill objectFit="contain" />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={handleRemoveImage}
                >
                  <X className="h-4 w-4" />
                  <span className="sr-only">Remove image</span>
                </Button>
              </div>
            ) : (
              <Label
                htmlFor="picture"
                className="relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted transition-colors"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">PNG, JPG, or JPEG</p>
                </div>
                <Input id="picture" type="file" className="hidden" accept="image/png, image/jpeg, image/jpg" onChange={handleFileChange} />
              </Label>
            )}
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={!file || isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Stethoscope className="mr-2 h-4 w-4" />}
              {isLoading ? "Analyzing..." : "Detect Disease"}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {isLoading && (
        <div className="flex items-center justify-center rounded-lg border p-8">
            <Loader2 className="mr-2 h-8 w-8 animate-spin" />
            <span className="text-lg">Analyzing image...</span>
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {result && !isLoading && (
        <>
          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle>AI Analysis Complete</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                {result.predictions.map((prediction, index) => {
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
              </div>
              <Alert>
                  <Stethoscope className="h-4 w-4" />
                  <AlertTitle>Disclaimer</AlertTitle>
                  <AlertDescription>
                      This is an AI-generated prediction. Always consult a qualified veterinarian for an accurate diagnosis.
                  </AlertDescription>
              </Alert>
            </CardContent>
            <CardFooter className="flex-col items-stretch gap-4">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="w-full">
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Consult a Veterinarian
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                        <DialogTitle>Find a Veterinarian</DialogTitle>
                        <DialogDescription>
                            Select an available veterinarian to start a consultation.
                        </DialogDescription>
                        </DialogHeader>
                        <div className="py-4 space-y-4 max-h-[60vh] overflow-y-auto">
                            {(vetsLoading || isUserLoading) && (
                                <div className="flex items-center justify-center p-8">
                                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                                </div>
                            )}
                            {!(vetsLoading || isUserLoading) && vets && vets.length === 0 && (
                                <div className="text-center text-muted-foreground p-8">
                                    <BriefcaseMedical className="mx-auto h-12 w-12 text-gray-400" />
                                    <h3 className="mt-2 text-sm font-medium">No Veterinarians Available</h3>
                                    <p className="mt-1 text-sm">Please check back later.</p>
                                </div>
                            )}
                            {!(vetsLoading || isUserLoading) && vets && vets.map((vet: any) => (
                                <div key={vet.id} className="flex items-center space-x-4 p-3 rounded-lg border hover:bg-muted">
                                    <Avatar className="h-14 w-14 border">
                                        <AvatarImage src={`https://picsum.photos/seed/${vet.id}/100/100`} alt={vet.name} data-ai-hint="doctor portrait" />
                                        <AvatarFallback>{vet.name?.charAt(0) || 'V'}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <p className="font-semibold">{vet.name}</p>
                                        <p className="text-sm text-muted-foreground">{vet.specialization}</p>
                                        <p className="text-xs text-muted-foreground">{vet.experience || 'N/A'} years experience</p>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-2">
                                        <Button variant="outline" size="sm" disabled>
                                            <MessageSquare className="mr-2 h-4 w-4" />
                                            Chat
                                        </Button>
                                        <Button variant="outline" size="sm" disabled>
                                            <Video className="mr-2 h-4 w-4" />
                                            Call
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </DialogContent>
                </Dialog>
            </CardFooter>
          </Card>
          
          <FeedbackForm 
            onSubmit={handleFeedbackSubmit}
            isSubmitted={feedbackSubmitted}
          />
        </>
      )}
    </div>
  );
}

    