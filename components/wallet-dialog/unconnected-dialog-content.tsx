import { DialogTitle, DialogDescription } from "@radix-ui/react-dialog";
import { Button } from "../ui/button";
import { DialogHeader } from "../ui/dialog";
import {
  useWallet,
  useWalletAdapter,
  WalletReadyState,
} from "@hermis/solana-headless-react";
import {
  PhantomWalletName,
  SolflareWalletName,
} from "@solana/wallet-adapter-wallets";

export const UnconnectedDialogContent = () => {
  const { select, connect } = useWallet();
  const solflareAdapter = useWalletAdapter(SolflareWalletName);
  const phantomAdapter = useWalletAdapter(PhantomWalletName);

  const isSolflareInstalled =
    solflareAdapter?.readyState === WalletReadyState.Installed;
  const isPhantomInstalled =
    phantomAdapter?.readyState === WalletReadyState.Installed;

  const handleConnectSolflare = async () => {
    try {
      select(SolflareWalletName);
      await connect();
    } catch (e) {
      console.log(e);
    }
  };

  const handleConnectPhantom = () => {
    select(PhantomWalletName);
    connect();
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Connect Wallet</DialogTitle>
        <DialogDescription>
          Choose a Solana wallet to connect to your account
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-4">
        <div className="space-y-3">
          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Phantom</h3>
                <p className="text-sm text-muted-foreground">
                  {isPhantomInstalled ? "Detected" : "Not installed"}
                </p>
              </div>
              <Button
                disabled={!isPhantomInstalled}
                className="ml-4"
                onClick={handleConnectPhantom}
              >
                Connect Phantom
              </Button>
            </div>
          </div>

          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Solflare</h3>
                <p className="text-sm text-muted-foreground">
                  {isSolflareInstalled ? "Detected" : "Not installed"}
                </p>
              </div>
              <Button
                disabled={!isSolflareInstalled}
                className="ml-4"
                onClick={handleConnectSolflare}
              >
                Connect Solflare
              </Button>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Need a wallet? Install one to get started
          </p>
        </div>
      </div>
    </>
  );
};
