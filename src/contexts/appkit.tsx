"use client";

import type { ReactNode } from "react";
import { createAppKit } from "@reown/appkit/react";
import { EthersAdapter } from "@reown/appkit-adapter-ethers";
import { arbitrum, optimism } from "@reown/appkit/networks";

// 1) Get projectId at https://dashboard.reown.com
const projectId =
  ((process as any)?.env?.NEXT_PUBLIC_REOWN_PROJECT_ID as string | undefined) ??
  "5f7b9f8e70ea61696c529dad95f5d80f";

export const isAppKitConfigured = Boolean(projectId);

// 2) Create a metadata object
const metadata = {
  name: "Slotgames",
  description: "Slotgames - Sports Betting on the Blockchain",
  url: "https://slotgames.com", // must match your domain
  icons: ["https://lotgames.com/favicon-96x96.png"],
};

let appKitInitialized = false;
let appKitInstance: ReturnType<typeof createAppKit> | undefined;
function ensureAppKitInitialized() {
  if (appKitInitialized) return;
  appKitInitialized = true;

  // 3) Create the AppKit instance (singleton)
  appKitInstance = createAppKit({
    adapters: [new EthersAdapter()],
    metadata,
    networks: [optimism, arbitrum],
    projectId,
    features: {
      analytics: true,
    },
    // Safety: avoid embedded mode unless explicitly enabled
    enableEmbedded: false,
  });

  // Ensure modal is closed on load; it should open only on user action.
  void appKitInstance?.close();
}

// 4) Wrap your layout or app with AppKit provider
export function AppKitProvider({ children }: { children: ReactNode }) {
  ensureAppKitInitialized();

  return (
    <>
      {children}
    </>
  );
}
