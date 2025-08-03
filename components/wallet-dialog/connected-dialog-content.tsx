import { DialogTitle, DialogDescription } from "@radix-ui/react-dialog";
import { Button } from "../ui/button";
import { DialogHeader } from "../ui/dialog";
import { useWallet } from "@hermis/solana-headless-react";

export const ConnectedDialogContent = () => {
  const { disconnect, wallet } = useWallet();

  const publicKey = wallet?.adapter.publicKey?.toString();

  return (
    <>
      <DialogHeader>
        <DialogTitle>Wallet Overview</DialogTitle>
        <DialogDescription>
          Your Solana wallet connection details and balances
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-4">
        <div className="border border-border rounded-lg p-4">
          <h3 className="font-semibold mb-2">Connection Status</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Wallet:</span>
              <span>{wallet?.adapter.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className="text-green-600 font-medium dark:text-green-400">
                {wallet?.adapter.connected ? "Connected" : "Approving"}
              </span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-muted-foreground">Address:</span>
              <span className="font-mono text-xs">{publicKey}</span>
            </div>
          </div>
        </div>

        <div className="border border-border rounded-lg p-4">
          <h3 className="font-semibold mb-2">Token Balances</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div>
                <span className="font-medium">SOL</span>
                <span className="text-xs text-muted-foreground ml-2">
                  Native
                </span>
              </div>
              <span className="font-mono">12.4589 SOL</span>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <span className="font-medium">USDC</span>
                <span className="text-xs text-muted-foreground ml-2">
                  SPL Token
                </span>
              </div>
              <span className="font-mono">1,247.89 USDC</span>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <span className="font-medium">BONK</span>
                <span className="text-xs text-muted-foreground ml-2">Meme</span>
              </div>
              <span className="font-mono">2,450,000 BONK</span>
            </div>
          </div>
        </div>

        <div className="border border-border rounded-lg p-4">
          <h3 className="font-semibold mb-2">Recent Activity</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Last Transaction:</span>
              <span className="font-mono text-xs">2 mins ago</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Network:</span>
              <span>Mainnet</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">RPC:</span>
              <span className="font-mono text-xs">
                https://api.mainnet-beta.solana.com
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" className="flex-1">
            Copy Address
          </Button>
          <Button variant="outline" className="flex-1">
            View on Explorer
          </Button>
        </div>
        <Button onClick={disconnect} variant="destructive" className="w-full">
          Disconnect Wallet
        </Button>
      </div>
    </>
  );
};
