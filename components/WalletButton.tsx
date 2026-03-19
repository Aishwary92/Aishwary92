'use client'

import { useWallet } from '@solana/wallet-adapter-react'
import { useWalletModal } from '@solana/wallet-adapter-react-ui'
import { truncateWallet } from '@/lib/utils'
import { useState, useRef, useEffect } from 'react'
import { Wallet, LogOut, User, ChevronDown } from 'lucide-react'
import Link from 'next/link'

export default function WalletButton() {
  const { publicKey, disconnect, connected } = useWallet()
  const { setVisible } = useWalletModal()
  const [showDropdown, setShowDropdown] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  if (!connected || !publicKey) {
    return (
      <button
        onClick={() => setVisible(true)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-solana-purple to-solana-green text-white font-semibold text-sm hover:opacity-90 transition-opacity cursor-pointer"
      >
        <Wallet size={16} />
        Connect Wallet
      </button>
    )
  }

  const address = publicKey.toBase58()

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-card-border bg-card text-white text-sm hover:border-solana-purple/50 transition-colors cursor-pointer"
      >
        <div className="w-2 h-2 rounded-full bg-solana-green" />
        {truncateWallet(address)}
        <ChevronDown size={14} className={`transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
      </button>

      {showDropdown && (
        <div className="absolute right-0 mt-2 w-56 rounded-xl border border-card-border bg-card shadow-xl z-50">
          <div className="px-4 py-3 border-b border-card-border">
            <p className="text-xs text-muted">Connected wallet</p>
            <p className="text-sm font-mono mt-1 break-all">{address}</p>
          </div>
          <div className="py-1">
            <Link
              href={`/builders/${address}`}
              onClick={() => setShowDropdown(false)}
              className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-white/5 transition-colors"
            >
              <User size={14} />
              View Profile
            </Link>
            <button
              onClick={() => {
                disconnect()
                setShowDropdown(false)
              }}
              className="flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-white/5 transition-colors w-full text-left cursor-pointer"
            >
              <LogOut size={14} />
              Disconnect
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
