"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { Lock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProPreviewProps {
  status: "idle" | "success" | "error";
  onSubmit: (formData: FormData) => Promise<void>;
}

const mockChartData = [
  { month: "Jan", buidlYield: 4.8, tradFiYield: 4.2 },
  { month: "Feb", buidlYield: 4.9, tradFiYield: 4.2 },
  { month: "Mar", buidlYield: 5.0, tradFiYield: 4.3 },
  { month: "Apr", buidlYield: 5.1, tradFiYield: 4.3 },
  { month: "May", buidlYield: 5.05, tradFiYield: 4.25 },
  { month: "Jun", buidlYield: 5.15, tradFiYield: 4.2 },
];

export function ProPreview({ status, onSubmit }: ProPreviewProps) {
  return (
    <div id="waitlist-section" className="relative mt-16 mb-8 max-w-5xl mx-auto">
      {/* Blurred Overlay with Email Capture Form */}
      <div className="absolute inset-0 z-10 bg-background/50 backdrop-blur-[5px] rounded-xl flex flex-col items-center justify-center border border-border/60 p-4">
        <div className="bg-card/95 backdrop-blur-md p-8 rounded-xl border shadow-2xl flex flex-col items-center text-center max-w-lg w-full">
          <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 border border-primary/20">
            <Lock className="h-5 w-5 text-primary" />
          </div>
          <h3 className="text-2xl font-bold tracking-tight mb-2">Need Institutional-Grade Data?</h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-md">
            Get custom AUM filters, historical yield spreads vs. U.S. Treasury Bills, and automated wallet flow alerts.
          </p>

          <form action={onSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
            <input 
              id="waitlist-email"
              type="email" 
              name="email"
              placeholder="Enter your work email" 
              required
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 flex-1"
            />
            <button 
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 py-2 rounded-md font-medium text-sm whitespace-nowrap transition-colors"
            >
              Join Pro Waitlist
            </button>
          </form>

          {status === "success" && (
            <p className="mt-4 text-sm text-emerald-600 dark:text-emerald-400 font-medium">
              You're on the list! We'll notify you when the Pro beta opens.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-sm text-red-500 font-medium">
              Something went wrong. Please check your email or try again.
            </p>
          )}
        </div>
      </div>

      {/* Mocked UI Layout (Blurred in Background) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pointer-events-none select-none opacity-40">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Advanced Filters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase text-muted-foreground">Minimum AUM</label>
              <div className="flex gap-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary">$100M+</Badge>
                <Badge variant="outline">$500M+</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase text-muted-foreground">Asset Class</label>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary">US Treasuries</Badge>
                <Badge variant="outline">Private Credit</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase text-muted-foreground">Custody Risk Model</label>
              <div className="w-full h-8 bg-muted rounded-md border border-dashed flex items-center px-3 text-xs text-muted-foreground">
                Whitelisted Custodians Only
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex justify-between items-center">
              <span>Historical Yield Spread vs. Benchmark</span>
              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500" /> BUIDL</span>
                <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-slate-400" /> 3-Mo T-Bill</span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockChartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#888" opacity={0.2} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                  <YAxis domain={[3.5, 5.5]} axisLine={false} tickLine={false} tick={{ fontSize: 12 }} tickFormatter={(val) => `${val}%`} />
                  <Line type="monotone" dataKey="buidlYield" stroke="#10b981" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="tradFiYield" stroke="#94a3b8" strokeWidth={2} dot={false} strokeDasharray="4 4" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}