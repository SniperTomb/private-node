export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
          <h3 className="font-semibold leading-none tracking-tight">Total Generations</h3>
          <p className="text-2xl font-bold mt-2">0</p>
          <p className="text-xs text-muted-foreground mt-1">Lifetime usage</p>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
          <h3 className="font-semibold leading-none tracking-tight">Available Credits</h3>
          <p className="text-2xl font-bold mt-2">10</p>
          <p className="text-xs text-muted-foreground mt-1">Refills monthly</p>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
          <h3 className="font-semibold leading-none tracking-tight">Current Plan</h3>
          <p className="text-2xl font-bold mt-2">Free</p>
          <p className="text-xs text-muted-foreground mt-1">Upgrade for more</p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Quick Start</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* We will add quick links here later */}
            <div className="h-32 rounded-xl border border-dashed flex items-center justify-center text-muted-foreground">
                Select a tool from the sidebar
            </div>
        </div>
      </div>
    </div>
  );
}
