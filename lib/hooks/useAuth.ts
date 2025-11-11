import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

/**
 * 認証状態を管理するカスタムフック
 * 現在ログインしているユーザーのIDを取得し、未ログインの場合は認証ページにリダイレクトする
 * @returns { userId: ユーザーID（未ログイン時はnull）, loading: 読み込み中かどうか }
 */
export function useAuth() {
  const router = useRouter()
  const [userId, setUserId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      try {
        const { data } = await supabase.auth.getUser()
        const uid = data.user?.id ?? null
        setUserId(uid)
        if (!uid) {
          router.push("/auth")
        }
      } catch (error) {
        console.error("Failed to get user:", error)
      } finally {
        setLoading(false)
      }
    })()
  }, [router])

  return { userId, loading }
}

