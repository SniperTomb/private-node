"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Type, MessageSquare, Share2, Globe, Image as ImageIcon, Palette } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { LogIn, Settings } from "lucide-react";

const tools = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "Brand Name Gen", href: "/tools/brand-name", icon: Type },
  { name: "Slogan Generator", href: "/tools/slogan", icon: MessageSquare },
  { name: "Social Media Post", href: "/tools/social-post", icon: Share2 },
  { name: "Website Content", href: "/tools/website-content", icon: Globe },
  { name: "Logo Generator", href: "/tools/logo-generator", icon: ImageIcon },
  { name: "Brand Kit Editor", href: "/tools/brand-kit", icon: Palette },
];

export function Sidebar({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  const containerClasses = mobile
    ? "flex h-full flex-col justify-between bg-background p-4"
    : "flex h-screen flex-col justify-between border-r bg-background p-4 w-64 hidden md:flex fixed left-0 top-0";

  return (
    <div className={containerClasses}>
      <div className="space-y-4">
        {!mobile && (
            <div className="flex items-center gap-2 px-2">
            <div className="h-8 w-8 rounded bg-primary" />
            <h1 className="text-xl font-bold tracking-tight">LINAX</h1>
            </div>
        )}
        <div className="space-y-1">
            {tools.map((tool) => (
                <Link
                key={tool.href}
                href={tool.href}
                className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors",
                    pathname === tool.href ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                )}
                >
                <tool.icon className="h-4 w-4" />
                {tool.name}
                </Link>
            ))}
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <span className="text-sm font-medium text-muted-foreground">Theme</span>
          <ThemeToggle />
        </div>
        <div className="rounded-lg border p-4">
          <div className="flex justify-between items-start mb-2">
             <h3 className="font-semibold">Credits</h3>
             <Link href="/login" className="text-xs underline text-muted-foreground flex items-center gap-1 hover:text-primary">
                <LogIn className="h-3 w-3" /> Sign In
             </Link>
          </div>
          <div className="mt-2 text-2xl font-bold">10</div>
          <p className="text-xs text-muted-foreground">Guest (Limited)</p>
        </div>
      </div>
    </div>
  );
}
