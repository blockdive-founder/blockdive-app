"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { joinWaitlist } from "./actions";

interface Pool {
  pool: string;
  project: string;
  symbol: string;
  chain: string;
  tvlUsd: number;
  apy: number;
}

export default function Home() {
  const [pools, setPools] = useState<Pool[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  useEffect(() => {
    async function fetchRWAData() {
      try {
        const res = await fetch("https://yields.llama.fi/pools");
        if (!res.ok) throw new Error("Failed to fetch data");
        
        const data = await res.json();

        // Use lowercase keywords for flexible matching against DefiLlama's IDs
        const targetKeywords = [
          "ondo", 
          "blackrock", 
          "franklin", 
          "securitize", 
          "hashnote", 
          "openeden",
          "maple",
          "backed" 
        ];

        // Filter by checking if the lowercase project name contains our keywords
        const rwaPools: Pool[] = data.data
          .filter((pool: Pool) => {
            const projectName = pool.project.toLowerCase();
            return targetKeywords.some((keyword) => projectName.includes(keyword));
          })
          .sort((a: Pool, b: Pool) => b.tvlUsd - a.tvlUsd)
          .slice(0, 15);

        setPools(rwaPools);
      } catch (error) {
        console.error("Error fetching DefiLlama data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchRWAData();
  }, []);

  const formatCurrency = (value: number) => {
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return `$${value.toLocaleString()}`;
  };

  const handleWaitlistSubmit = async (formData: FormData) => {
    const result = await joinWaitlist(formData);
    if (result?.success) {
      setStatus("success");
    } else {
      setStatus("error");
    }
  };

  return (
    <main className="container mx-auto py-12 px-4 max-w-5xl">
      <div className="mb-10 text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">The Front Page of Tokenized Treasuries</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Track real-world yields across BlackRock, Ondo, and Franklin Templeton. See where smart money is parking on-chain cash.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Global RWA Leaderboard</CardTitle>
          <CardDescription>Live yields and TVL for top institutional tokenized funds.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="py-10 text-center text-muted-foreground animate-pulse">
              Syncing live on-chain data from DefiLlama...
            </div>
          ) : pools.length === 0 ? (
            <div className="py-10 text-center text-muted-foreground">
              No RWA data found. Please check API connection.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Asset</TableHead>
                  <TableHead>Issuer / Protocol</TableHead>
                  <TableHead>Network</TableHead>
                  <TableHead className="text-right">Total Value (AUM)</TableHead>
                  <TableHead className="text-right">7-Day APY</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pools.map((pool) => (
                  <TableRow key={pool.pool}>
                    <TableCell className="font-medium">
                      <Badge variant="outline" className="text-sm">
                        {pool.symbol}
                      </Badge>
                    </TableCell>
                    <TableCell className="capitalize">{pool.project.replace(/-/g, " ")}</TableCell>
                    <TableCell className="capitalize">{pool.chain}</TableCell>
                    <TableCell className="text-right font-mono">
                      {formatCurrency(pool.tvlUsd)}
                    </TableCell>
                    <TableCell className="text-right font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                      {pool.apy.toFixed(2)}%
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
      
      {/* Painted Door Waitlist Prompt */}
      <div className="mt-16 text-center bg-muted/50 rounded-lg p-8 border max-w-2xl mx-auto">
        <h3 className="text-2xl font-semibold mb-2">Need Institutional-Grade Data?</h3>
        <p className="text-muted-foreground mb-6">
          Get custom AUM filters, wallet tracking, and historical yield spreads vs. US Treasury Bills.
        </p>
        
        {/* Email Capture Form */}
        <form 
          action={handleWaitlistSubmit}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input 
            type="email" 
            name="email"
            placeholder="Enter your email" 
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 flex-1"
          />
          <button 
            type="submit"
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 py-2 rounded-md font-medium whitespace-nowrap"
          >
            Join Waitlist
          </button>
        </form>

        {/* Feedback Messages */}
        {status === "success" && (
          <p className="mt-4 text-sm text-emerald-600 dark:text-emerald-400 font-medium">
            You're on the list! We'll notify you when the Pro beta opens.
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 text-sm text-red-600 font-medium">
            Something went wrong. Please try again.
          </p>
        )}
      </div>
    </main>
  );
}