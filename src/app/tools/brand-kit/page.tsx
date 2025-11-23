"use client";

import { ToolLayout } from "@/components/tool-layout";
import { generateBrandKit } from "@/app/actions/brand-kit";

export default function BrandKitTool() {
  return (
    <ToolLayout
      title="Brand Kit Editor"
      description="Get AI suggestions for your brand's colors, typography, and style."
      inputLabel="Describe your brand vibe"
      inputPlaceholder="e.g., Modern, minimalist, eco-friendly, professional..."
      onGenerate={generateBrandKit}
    />
  );
}
