"use client"

import React from "react"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase"

export function Header() {
  const router = useRouter()
  const pathname = usePathname()
  const [loading, setLoading] = React.useState(false)
  const [userEmail, setUserEmail] = React.useState<string | null>(null)

  React.useEffect(() => {
    // ユーザー情報を取得
    const fetchUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUserEmail(data.user?.email ?? null)
    }

    fetchUser()

    // 認証状態の変更を監視
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  async function handleLogout() {
    setLoading(true)
    try {
      await supabase.auth.signOut()
      router.push("/auth")
    } finally {
      setLoading(false)
    }
  }

  // Hide on auth page to avoid redundant logout
  const hidden = pathname === "/auth"
  if (hidden) return null

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b bg-white/90 backdrop-blur px-4 py-2">
      <div className="mx-auto max-w-5xl flex items-center justify-between">
        <div className="text-sm font-medium">禁煙アプリ</div>
        <div className="flex items-center gap-3">
          {userEmail && (
            <span className="text-sm text-muted-foreground hidden sm:inline">
              {userEmail}
            </span>
          )}
          <Button size="sm" variant="outline" onClick={handleLogout} disabled={loading}>
            {loading ? "ログアウト中..." : "ログアウト"}
          </Button>
        </div>
      </div>
    </header>
  )
}


