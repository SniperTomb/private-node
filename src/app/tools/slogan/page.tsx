"use client";

import { ToolLayout } from "@/components/tool-layout";
import { generateSlogan } from "@/app/actions/slogan";

export default function SloganTool() {
  return (
    <ToolLayout
      title="Slogan Generator"
      description="Craft catchy taglines that stick in your customers' minds."
      inputLabel="Describe your brand"
      inputPlaceholder="e.g., A high-end sneaker brand for athletes..."
      onGenerate={generateSlogan}
    />
  );
}
