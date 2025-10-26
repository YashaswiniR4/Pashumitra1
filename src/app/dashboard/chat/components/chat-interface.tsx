
"use client";

import { useState, useRef, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Send, Mic, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Icons } from "@/components/icons";
import { askQuestion } from "../actions";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: input,
      sender: "user",
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
        const aiResponse = await askQuestion(input);
        const aiMessage: Message = {
            id: `ai-${Date.now()}`,
            text: aiResponse.answer,
            sender: "ai",
        };
        setMessages((prev) => [...prev, aiMessage]);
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
                  "max-w-md rounded-lg p-3",
                  message.sender === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary"
                )}
              >
                <p className="text-sm whitespace-pre-wrap">{message.text}</p>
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
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question here..."
            className="flex-1"
            disabled={isLoading}
          />
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button type="button" variant="ghost" size="icon" className="text-muted-foreground" disabled>
                    <Mic className="h-5 w-5" />
                    <span className="sr-only">Use voice input</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Voice input coming soon!</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            <Send className="h-5 w-5" />
            <span className="sr-only">Send message</span>
          </Button>
        </form>
      </div>
    </Card>
  );
}
