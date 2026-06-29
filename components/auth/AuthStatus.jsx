'use client'

import { useEffect, useState } from 'react'
import { account, OAuthProvider } from '@/lib/appwrite'
import { Github, LogOut, LogIn, Loader2 } from 'lucide-react'

export default function AuthStatus({ variant = 'primary', redirectPath = '/onboarding' }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const me = await account.get()
        if (mounted) setUser(me)
      } catch (_) {
        if (mounted) setUser(null)
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [])

  const login = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : ''
    account.createOAuth2Session(
      OAuthProvider.Github,
      `${origin}${redirectPath}`,
      `${origin}/?auth=failed`
    )
  }


  const logout = async () => {
    try {
      await account.deleteSession('current')
    } catch (_) {}
    setUser(null)
    if (typeof window !== 'undefined') window.location.href = '/'
  }

  if (loading) {
    return (
      <div className="inline-flex items-center gap-2 text-[#A5A299] text-sm">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>Loading…</span>
      </div>
    )
  }

  if (!user) {
    if (variant === 'primary') {
      return (
        <button onClick={login} className="btn-primary whitespace-nowrap">
          <Github className="h-4 w-4" />
          Start Your Journey
        </button>
      )
    }
    return (
      <button onClick={login} className="btn-secondary whitespace-nowrap !py-2 !px-4 text-sm">
        <LogIn className="h-4 w-4" />
        <span className="hidden sm:inline">Sign in with GitHub</span>
        <span className="sm:hidden">Sign in</span>
      </button>
    )
  }

  const initials = (user?.name || user?.email || 'U').slice(0, 1).toUpperCase()

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-[#F0883E] flex items-center justify-center text-[#121211] font-bold text-sm">
          {initials}
        </div>
        <span className="text-sm text-[#EDEBE4] hidden sm:inline">
          {user?.name || user?.email}
        </span>
      </div>
      <button
        onClick={logout}
        className="text-[#A5A299] hover:text-[#EDEBE4] flex items-center gap-1 text-sm"
      >
        <LogOut className="h-4 w-4" />
        Logout
      </button>
    </div>
  )
}
