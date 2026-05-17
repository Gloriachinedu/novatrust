"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { useWallet } from "@/hooks/useWallet";
import { signOut } from "@/lib/auth";

export function Navbar() {
  const { user, isAuthenticated } = useAuth();
  const { wallet, connectFreighter, disconnect } = useWallet();

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-xl font-bold text-nova-purple">
        NovaTrust
      </Link>

      <div className="flex items-center gap-4">
        {isAuthenticated ? (
          <>
            <Link href="/dashboard" className="text-sm text-gray-600 hover:text-gray-900">
              Dashboard
            </Link>
            <Link href="/escrow/new" className="text-sm text-gray-600 hover:text-gray-900">
              New Escrow
            </Link>
            {wallet.connected ? (
              <button
                onClick={disconnect}
                className="text-xs bg-gray-100 px-3 py-1.5 rounded-full font-mono"
              >
                {wallet.address?.slice(0, 6)}…{wallet.address?.slice(-4)}
              </button>
            ) : (
              <button
                onClick={connectFreighter}
                className="text-sm bg-nova-purple text-white px-4 py-2 rounded-lg hover:bg-purple-700"
              >
                Connect Wallet
              </button>
            )}
            <button
              onClick={() => signOut()}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Sign out
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900">
              Sign in
            </Link>
            <Link
              href="/register"
              className="text-sm bg-nova-purple text-white px-4 py-2 rounded-lg hover:bg-purple-700"
            >
              Get started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
