"use client";

import { useWallet, useSolanaBalance } from "@hermis/solana-headless-react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ConnectedDialogContent } from "./connected-dialog-content";
import { UnconnectedDialogContent } from "./unconnected-dialog-content";

export default function WalletDialog() {
  const connected = true;
  return (
    <Dialog>
      <DialogTrigger>
        <Button>{connected ? "Wallet" : "Connect"}</Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        {connected ? <ConnectedDialogContent /> : <UnconnectedDialogContent />}
      </DialogContent>
    </Dialog>
  );
}
