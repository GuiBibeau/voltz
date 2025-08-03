"use client";

import { useWallet } from "@hermis/solana-headless-react";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { ConnectedDialogContent } from "./connected-dialog-content";
import { UnconnectedDialogContent } from "./unconnected-dialog-content";

export default function WalletDialog() {
  const { connected } = useWallet();

  return (
    <Dialog>
      <DialogTrigger>{connected ? "Wallet" : "Connect"}</DialogTrigger>
      <DialogContent className="max-w-md">
        {connected ? <ConnectedDialogContent /> : <UnconnectedDialogContent />}
      </DialogContent>
    </Dialog>
  );
}
