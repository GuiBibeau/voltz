import { DialogTitle, DialogDescription } from "@radix-ui/react-dialog";
import { Button } from "../ui/button";
import { DialogHeader } from "../ui/dialog";

export const UnconnectedDialogContent = () => {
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
                  Popular Solana wallet
                </p>
              </div>
              <Button className="ml-4">Connect Phantom</Button>
            </div>
          </div>

          <div className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Solflare</h3>
                <p className="text-sm text-muted-foreground">Not installed</p>
              </div>
              <Button disabled className="ml-4">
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
