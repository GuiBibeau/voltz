"use client";

import { HermisProvider } from "@hermis/solana-headless-react";
import { PhantomWalletAdapter } from "@solana/wallet-adapter-phantom";
import { SolflareWalletAdapter } from "@solana/wallet-adapter-solflare";
import { WalletAdapterNetwork } from "@hermis/solana-headless-core";
import { ThemeProvider } from "next-themes";
import { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  const wallets = [new PhantomWalletAdapter(), new SolflareWalletAdapter()];

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <HermisProvider
        rpcEndpoint="https://api.devnet.solana.com"
        network={WalletAdapterNetwork.Devnet}
        autoConnect={true}
        additionalAdapters={wallets}
      >
        {children}
      </HermisProvider>
    </ThemeProvider>
  );
}
