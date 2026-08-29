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
                    {/* Clean up the DefiLlama ID strings (e.g., franklin-templeton -> franklin templeton) */}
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
      
      <div className="mt-16 text-center bg-muted/50 rounded-lg p-8 border">
        <h3 className="text-2xl font-semibold mb-2">Need Institutional-Grade Data?</h3>
        <p className="text-muted-foreground mb-6">
          Get custom AUM filters, wallet tracking, and historical yield spreads vs. US Treasury Bills.
        </p>
        <button className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 py-2 rounded-md font-medium">
          Join Blockdive Pro Waitlist
        </button>
      </div>
    </main>
  );
}