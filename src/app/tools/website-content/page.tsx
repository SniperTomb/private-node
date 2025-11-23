"use client";

import { ToolLayout } from "@/components/tool-layout";
import { generateWebsiteContent } from "@/app/actions/website-content";

export default function WebsiteContentTool() {
  return (
    <ToolLayout
      title="Website Content Generator"
      description="Generate professional copy for your website's landing page."
      inputLabel="Describe your product or service"
      inputPlaceholder="e.g., A SaaS platform that helps freelancers manage their taxes..."
      onGenerate={generateWebsiteContent}
    />
  );
}
