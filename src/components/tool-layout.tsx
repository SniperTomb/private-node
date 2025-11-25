"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Zap } from "lucide-react";
import { LimitReachedModal } from "@/components/limit-reached-modal";

interface ToolLayoutProps {
  title: string;
  description: string;
  inputLabel: string;
  inputPlaceholder: string;
  onGenerate: (input: string, mode: "fast" | "slow") => Promise<string>;
  outputTitle?: string;
}

export function ToolLayout({
  title,
  description,
  inputLabel,
  inputPlaceholder,
  onGenerate,
  outputTitle = "Result",
}: ToolLayoutProps) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"fast" | "slow">("slow");
  const [showLimitModal, setShowLimitModal] = useState(false);

  const handleGenerate = async () => {
    if (!input) return;
    setLoading(true);
    try {
      const result = await onGenerate(input, mode);
      setOutput(result);
    } catch (error: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
      if (error.message === "LIMIT_REACHED" || (error.digest && error.digest.includes("LIMIT_REACHED"))) {
          setShowLimitModal(true);
      } else {
          console.error(error);
          setOutput("An error occurred. If you are a guest, you may have reached your limit.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2 h-full">
      <LimitReachedModal open={showLimitModal} onOpenChange={setShowLimitModal} />
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              {inputLabel}
            </label>
            <textarea
              className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              placeholder={inputPlaceholder}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4 bg-muted/50 p-4 rounded-lg">
             <div className="flex-1">
                 <span className="text-sm font-medium">Model Speed</span>
                 <p className="text-xs text-muted-foreground">{mode === "fast" ? "Pro Model (5 Credits)" : "Standard Model (1 Credit)"}</p>
             </div>
             <div className="flex items-center gap-2">
                 <Button
                    variant={mode === "slow" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setMode("slow")}
                 >
                    Standard
                 </Button>
                 <Button
                    variant={mode === "fast" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setMode("fast")}
                 >
                    <Zap className="mr-1 h-3 w-3" /> Fast
                 </Button>
             </div>
          </div>

          <Button onClick={handleGenerate} disabled={loading || !input} className="w-full">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {loading ? "Generating..." : "Generate"}
          </Button>
        </div>
      </div>
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
        <div className="flex flex-col space-y-1.5 p-6">
          <h3 className="font-semibold leading-none tracking-tight">{outputTitle}</h3>
        </div>
        <div className="p-6 pt-0">
          <div className="min-h-[300px] rounded-md bg-muted/50 p-4 whitespace-pre-wrap">
            {output || <span className="text-muted-foreground italic">Output will appear here...</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
