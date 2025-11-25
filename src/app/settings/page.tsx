"use client";

import { Button } from "@/components/ui/button";
import { updateSettings } from "@/app/actions/settings";
import { useState } from "react";
import { Loader2 } from "lucide-react";

export default function SettingsPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setSuccess(false);
    const formData = new FormData(event.currentTarget);
    await updateSettings(formData);
    setLoading(false);
    setSuccess(true);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and defaults.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 rounded-lg border p-6 bg-card">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">General</h2>

          <div className="space-y-2">
            <label className="text-sm font-medium">Default Model Speed</label>
            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-2 border rounded-md p-3 cursor-pointer hover:bg-muted/50 w-full">
                <input type="radio" name="defaultModel" value="slow" defaultChecked />
                <div className="flex flex-col">
                    <span className="font-medium">Standard (1 Credit)</span>
                    <span className="text-xs text-muted-foreground">Good for drafts and simple tasks</span>
                </div>
              </label>
              <label className="flex items-center space-x-2 border rounded-md p-3 cursor-pointer hover:bg-muted/50 w-full">
                <input type="radio" name="defaultModel" value="fast" />
                <div className="flex flex-col">
                    <span className="font-medium">Fast/Pro (5 Credits)</span>
                    <span className="text-xs text-muted-foreground">High quality, better reasoning</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Notifications</h2>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <label className="text-base font-medium">Email Updates</label>
              <p className="text-sm text-muted-foreground">Receive usage reports and product updates.</p>
            </div>
            <input type="checkbox" name="notifications" className="h-5 w-5" />
          </div>
        </div>

        <div className="flex items-center gap-4">
            <Button type="submit" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Changes
            </Button>
            {success && <span className="text-green-500 text-sm font-medium">Settings saved successfully!</span>}
        </div>
      </form>
    </div>
  );
}
