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
import { ProPreview } from "@/components/pro-preview";
import { joinWaitlist } from "./actions";
import Image from "next/image";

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

        // Target institutional and tokenized treasury protocols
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
      {/* Header */}
      <div className="mb-10 text-center space-y-4 flex flex-col items-center">
        <div className="flex items-center gap-3">
          <Image
          src="/logo.png"
          alt="Blockdive Logo"
          width={40}
          height={40}
          className="rounded-lg"
          priority
          />
          <span className="text-2xl font-bold tracking-tight">BLOCKDIVE</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight">The Front Page of Tokenized Treasuries</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Track real-world yields across BlackRock, Ondo, and Franklin Templeton. See where smart money is parking on-chain cash.
        </p>
      </div>

      {/* Live Data Table */}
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
      
      {/* Pro Preview & Painted Door Waitlist Component */}
      <ProPreview status={status} onSubmit={handleWaitlistSubmit} />
    </main>
  );
}