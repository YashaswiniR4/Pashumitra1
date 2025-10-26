
"use client";

import { useState, useRef, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Send, Mic, Loader2, StopCircle, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Icons } from "@/components/icons";
import { askQuestion } from "../actions";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  audioData?: string | null;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial",
      text: "Hello! I'm Pashu AI. How can I help you with your livestock today?",
      sender: "ai",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const handleVoiceInput = async () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        audioChunksRef.current = [];

        mediaRecorder.ondataavailable = (event) => {
          audioChunksRef.current.push(event.data);
        };

        mediaRecorder.onstop = () => {
          const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
          // Note: a more advanced implementation would use a speech-to-text API here.
          // For this example, we'll just simulate a transcribed message.
          setInput("(Voice input recorded, transcription pending API)");
          stream.getTracks().forEach(track => track.stop());
        };

        mediaRecorder.start();
        setIsRecording(true);
      } catch (error) {
        console.error("Error accessing microphone:", error);
        // You would show a toast or alert to the user here
      }
    }
  };


  const playAudio = (audioData: string) => {
    if (audioRef.current) {
      audioRef.current.src = audioData;
      audioRef.current.play();
    }
  };

  const handleSubmit = async (e: React.FormEvent, generateAudio: boolean = false) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: input,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsLoading(true);

    try {
        const aiResponse = await askQuestion(currentInput, generateAudio);
        const aiMessage: Message = {
            id: `ai-${Date.now()}`,
            text: aiResponse.answer,
            sender: "ai",
            audioData: aiResponse.audioData?.media
        };
        setMessages((prev) => [...prev, aiMessage]);
        if (aiMessage.audioData) {
            playAudio(aiMessage.audioData);
        }
    } catch (error) {
        const errorMessage: Message = {
            id: `err-${Date.now()}`,
            text: "Sorry, I'm having trouble connecting. Please try again later.",
            sender: "ai",
        };
        setMessages((prev) => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Card className="flex flex-col h-full">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex items-start gap-3",
                message.sender === "user" ? "justify-end" : ""
              )}
            >
              {message.sender === "ai" && (
                <Avatar className="h-9 w-9 border-2 border-primary/50">
                  <div className="flex h-full w-full items-center justify-center bg-primary/10">
                    <Icons.logo className="h-6 w-6 text-primary" />
                  </div>
                  <AvatarFallback>AI</AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "max-w-md rounded-lg p-3 relative group",
                  message.sender === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary"
                )}
              >
                <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                 {message.sender === 'ai' && message.audioData && (
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute -bottom-4 -right-4 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity bg-accent text-accent-foreground"
                    onClick={() => playAudio(message.audioData!)}
                  >
                    <Volume2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
              {message.sender === "user" && (
                <Avatar className="h-9 w-9">
                  <AvatarImage src="https://picsum.photos/seed/avatar/100/100" alt="User" data-ai-hint="farmer portrait" />
                  <AvatarFallback>FA</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
             <div className="flex items-start gap-3">
                <Avatar className="h-9 w-9 border-2 border-primary/50">
                    <div className="flex h-full w-full items-center justify-center bg-primary/10">
                        <Icons.logo className="h-6 w-6 text-primary" />
                    </div>
                    <AvatarFallback>AI</AvatarFallback>
                </Avatar>
                <div className="max-w-md rounded-lg p-3 bg-secondary flex items-center">
                    <Loader2 className="h-5 w-5 text-muted-foreground animate-spin" />
                </div>
             </div>
          )}
        </div>
      </ScrollArea>
      <div className="border-t p-4">
        <form onSubmit={(e) => handleSubmit(e, true)} className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question or use the mic..."
            className="flex-1"
            disabled={isLoading}
          />
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button type="button" variant={isRecording ? 'destructive' : 'ghost'} size="icon" className="text-muted-foreground" onClick={handleVoiceInput}>
                    {isRecording ? <StopCircle className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                    <span className="sr-only">{isRecording ? "Stop recording" : "Use voice input"}</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{isRecording ? "Stop recording" : "Use voice input"}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            <Send className="h-5 w-5" />
            <span className="sr-only">Send message</span>
          </Button>
        </form>
      </div>
      <audio ref={audioRef} className="hidden" />
    </Card>
  );
}

