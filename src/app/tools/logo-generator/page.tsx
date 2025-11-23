"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { generateLogo } from "@/app/actions/logo-generator";

export default function LogoGeneratorTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!input) return;
    setLoading(true);
    try {
      const result = await generateLogo(input);
      setOutput(result);
    } catch (error) {
        console.error(error)
        setOutput("Error generating logo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2 h-full">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Logo Generator</h1>
          <p className="text-muted-foreground">Create unique logos for your brand using AI.</p>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">
              Describe your logo
            </label>
            <textarea
              className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              placeholder="e.g., A minimalist geometric fox logo, orange and white, vector style..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <Button onClick={handleGenerate} disabled={loading || !input} className="w-full">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {loading ? "Generating Logo..." : "Generate Logo"}
          </Button>
        </div>
      </div>
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm flex items-center justify-center min-h-[300px] p-6">
        {output ? (
            output.startsWith("http") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={output} alt="Generated Logo" className="rounded-md max-w-full h-auto shadow-lg" />
            ) : (
                <p className="text-muted-foreground">{output}</p>
            )
        ) : (
            <span className="text-muted-foreground italic">Logo will appear here...</span>
        )}
      </div>
    </div>
  );
}
