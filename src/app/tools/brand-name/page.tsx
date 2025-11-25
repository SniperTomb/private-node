"use client";

import { ToolLayout } from "@/components/tool-layout";
import { generateBrandName } from "@/app/actions/brand-name";

export default function BrandNameTool() {
  return (
    <ToolLayout
      title="Brand Name Generator"
      description="Create unique and memorable names for your business or product."
      inputLabel="Describe your business"
      inputPlaceholder="e.g., A sustainable coffee shop in Seattle that focuses on fair trade beans and community events..."
      onGenerate={generateBrandName}
    />
  );
}
