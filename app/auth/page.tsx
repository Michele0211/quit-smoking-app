"use client"

import React from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase"
import { Navigation } from "@/components/ui/navigation"

export default function AuthPage() {
  const router = useRouter()
  const [mode, setMode] = React.useState<"login" | "signup">("login")
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      } else {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) throw error
      }
      router.push("/counter")
    } catch (err: any) {
      let errorMessage = err?.message ?? "認証に失敗しました"
      
      // example.comなどのテスト用ドメインがブロックされている場合の説明を追加
      if (errorMessage.includes("invalid") && email.includes("example.com")) {
        errorMessage = "example.comドメインは使用できません。実際のメールアドレス（Gmailなど）を使用するか、Supabaseの設定でテスト用ドメインのブロックを解除してください。"
      }
      
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center p-6 md:p-10 pb-20">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{mode === "login" ? "ログイン" : "サインアップ"}</CardTitle>
          <CardDescription>メールアドレスとパスワードで{mode === "login" ? "ログイン" : "アカウント作成"}できます。</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">メールアドレス</label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">パスワード</label>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {error && <div className="text-sm text-red-600 text-center">{error}</div>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "送信中..." : mode === "login" ? "ログイン" : "サインアップ"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => setMode((m) => (m === "login" ? "signup" : "login"))}
            >
              {mode === "login" ? "アカウントをお持ちでない方はこちら" : "すでにアカウントをお持ちの方はこちら"}
            </Button>
          </form>
        </CardContent>
      </Card>
      <Navigation />
    </div>
  )
}


