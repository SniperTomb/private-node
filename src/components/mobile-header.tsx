"use client";

import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Sidebar } from "@/components/sidebar";
import { useState } from "react";

export function MobileHeader() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-between p-4 border-b md:hidden bg-background sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded bg-primary" />
        <span className="font-bold text-lg">LINAX</span>
      </div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Open menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-72">
           {/* We reuse the Sidebar logic but remove the fixed positioning styles */}
           <div className="h-full">
              <Sidebar mobile />
           </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
