"use client";

import { ToolLayout } from "@/components/tool-layout";
import { generateSocialPost } from "@/app/actions/social-post";

export default function SocialPostTool() {
  return (
    <ToolLayout
      title="Social Media Post Generator"
      description="Create engaging content for your social media channels."
      inputLabel="What is this post about?"
      inputPlaceholder="e.g., Launching our new summer collection with a 20% discount..."
      onGenerate={generateSocialPost}
    />
  );
}
