import type { Metadata } from "next"
import "./globals.css"
import SolanaWalletProvider from "@/providers/WalletProvider"
import Navbar from "@/components/Navbar"

export const metadata: Metadata = {
  title: "SolanaBuilt — The Public Home for Solana Builders",
  description:
    "Submit, showcase, and discover Solana hackathon projects. Every builder gets a permanent public portfolio.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground font-[family-name:var(--font-body)]">
        <SolanaWalletProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-card-border py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted">
                SolanaBuilt — The public archive of Solana hackathon projects.
              </p>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted hover:text-white transition-colors"
              >
                GitHub
              </a>
            </div>
          </footer>
        </SolanaWalletProvider>
      </body>
    </html>
  )
}
