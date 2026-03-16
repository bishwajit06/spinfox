"use client";

import React from "react";
import { motion } from "framer-motion";
import { Wallet } from "lucide-react";
import { useAppKit, useAppKitAccount } from "@reown/appkit/react";
import { isAppKitConfigured } from "@/contexts/appkit";
import { toast } from "react-toastify";

function shortenAddress(addr: string) {
  return addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : "";
}

export default function WalletConnectControl({
  variant = "pill",
}: {
  variant?: "pill" | "icon";
}) {
  // If AppKit isn't configured (missing project id), render a safe fallback.
  if (!isAppKitConfigured) {
    const notifyMissingConfig = () => {
      toast.error(
        "WalletConnect is not configured. Add NEXT_PUBLIC_REOWN_PROJECT_ID and restart the dev server."
      );
    };

    if (variant === "icon") {
      return (
        <motion.button
          type="button"
          onClick={notifyMissingConfig}
          className="p-2.5 bg-white/80 dark:bg-black/20 backdrop-blur-md rounded-2xl border border-gray-300 dark:border-white/10 hover:border-primary/50 transition-all shadow-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="WalletConnect not configured"
          title="Missing NEXT_PUBLIC_REOWN_PROJECT_ID (restart dev server after adding)"
        >
          <Wallet className="w-5 h-5 text-gray-500 dark:text-white/60" />
        </motion.button>
      );
    }

    return (
      <motion.button
        type="button"
        onClick={notifyMissingConfig}
        className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-2xl border border-gray-300 dark:border-white/10 bg-white/70 dark:bg-black/20 text-gray-700 dark:text-white/70 hover:border-primary/50 transition-all shadow-sm"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        title="Missing NEXT_PUBLIC_REOWN_PROJECT_ID (restart dev server after adding)"
      >
        <Wallet className="w-4 h-4" />
        <span className="text-sm font-medium">Connect</span>
      </motion.button>
    );
  }

  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();

  if (variant === "icon") {
    return (
      <motion.button
        type="button"
        onClick={() => open()}
        className="p-2.5 bg-white/80 dark:bg-black/20 backdrop-blur-md rounded-2xl border border-gray-300 dark:border-white/10 hover:border-primary/50 transition-all shadow-sm"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isConnected ? "Wallet account" : "Connect wallet"}
      >
        <Wallet className="w-5 h-5 text-gray-700 dark:text-white" />
      </motion.button>
    );
  }

  return isConnected ? (
    <motion.button
      type="button"
      onClick={() => open()}
      className="hidden lg:flex items-center gap-2 bg-white/80 dark:bg-black/20 backdrop-blur-md rounded-2xl border border-gray-300 dark:border-white/10 px-4 py-2 hover:border-primary/50 transition-all shadow-sm"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="w-2 h-2 rounded-full bg-green-500 dark:bg-green-400 animate-pulse" />
      <span className="text-sm text-gray-900 dark:text-white font-medium">
        {shortenAddress(address || "")}
      </span>
    </motion.button>
  ) : (
    <motion.button
      type="button"
      onClick={() => open()}
      className="hidden lg:flex items-center gap-2 bg-gradient-to-r from-primary to-purple-600 rounded-2xl px-4 py-2 hover:shadow-lg hover:shadow-primary/50 transition-all"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Wallet className="w-4 h-4 text-white" />
      <span className="text-sm text-white font-medium">Connect</span>
    </motion.button>
  );
}

