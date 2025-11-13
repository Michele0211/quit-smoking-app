"use client"

import React from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/ui/navigation"
import { useAuth } from "@/lib/hooks/useAuth"
import { useGoalSettings } from "@/lib/hooks/useGoalSettings"
import {
  formatDateJapanese,
  calculateDaysUntil,
  PRICE_PER_CIGARETTE,
} from "@/lib/utils"
import { supabase } from "@/lib/supabase"

type SmokingRecord = {
  date: string
  count: number
}

const DAYS_TO_DISPLAY = 7

export default function DashboardPage() {
  const { userId } = useAuth()
  const { goalDate, dailyTarget, pricePerCigarette } = useGoalSettings()
  const [data, setData] = React.useState<Array<{ date: string; count: number }>>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!userId) return
    let isMounted = true
    ;(async () => {
      setLoading(true)
      setError(null)
      try {
        const { data: rows, error: err } = await supabase
          .from("smoking_records")
          .select("date,count")
          .eq("user_id", userId)
        if (err) throw err

        // Aggregate by date: take the max count per date (represents that day's total)
        const grouped = new Map<string, number>()
        for (const r of (rows as SmokingRecord[]) || []) {
          const d = r.date
          const c = typeof r.count === "number" ? r.count : Number(r.count)
          const prev = grouped.get(d) ?? 0
          grouped.set(d, Math.max(prev, c))
        }

        const aggregated = Array.from(grouped.entries())
          .map(([date, count]) => ({ date, count }))
          .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
          .slice(-DAYS_TO_DISPLAY)

        if (isMounted) setData(aggregated)
      } catch (e: any) {
        if (isMounted) setError(e?.message ?? "データ取得に失敗しました")
      } finally {
        if (isMounted) setLoading(false)
      }
    })()
    return () => {
      isMounted = false
    }
  }, [userId])

  const totalWeek = data.reduce((sum, d) => sum + d.count, 0)
  const pricePerCig = pricePerCigarette ? Number(pricePerCigarette) : PRICE_PER_CIGARETTE
  const consumedYen = totalWeek * pricePerCig

  // 目標設定日がグラフのデータ範囲内にあるかチェック
  const isGoalDateInRange =
    goalDate &&
    data.length > 0 &&
    goalDate >= data[0]?.date &&
    goalDate <= data[data.length - 1]?.date

  const daysUntilGoal = calculateDaysUntil(goalDate)
  const goalDateLabel =
    goalDate && daysUntilGoal !== null
      ? `目標達成日${daysUntilGoal >= 0 ? `（残り${daysUntilGoal}日）` : `（${Math.abs(daysUntilGoal)}日経過）`}`
      : "目標達成日"

  const targetCount = dailyTarget ? Number(dailyTarget) : null
  const daysUntilGoalText =
    daysUntilGoal !== null
      ? daysUntilGoal >= 0
        ? `目標達成まで残り${daysUntilGoal}日`
        : `目標達成日から${Math.abs(daysUntilGoal)}日経過`
      : null

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center p-8 pb-20">
      <div className="w-full max-w-5xl flex flex-col gap-8">
        {(goalDate || dailyTarget) && (
          <Card>
            <CardHeader>
              <CardTitle>目標設定</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                {goalDate && (
                  <div>
                    <div className="text-sm text-muted-foreground">目標達成日</div>
                    <div className="text-lg font-semibold">{formatDateJapanese(goalDate)}</div>
                  </div>
                )}
                {dailyTarget && (
                  <div>
                    <div className="text-sm text-muted-foreground">1日の目標喫煙本数</div>
                    <div className="text-lg font-semibold">{dailyTarget} 本</div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>消費金額</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">¥{consumedYen.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground mt-1">今週の喫煙による消費金額</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>健康メリット</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">+ 良好</div>
              <div className="text-sm text-muted-foreground mt-1">咳・息切れの改善、味覚の回復</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>日ごとの喫煙本数（{DAYS_TO_DISPLAY}日間）</CardTitle>
              {goalDate && daysUntilGoalText && (
                <div className="text-sm font-semibold text-red-600">{daysUntilGoalText}</div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 20, right: 80, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis allowDecimals={false} />
                  <Tooltip formatter={(value) => [`${value} 本`, "本数"]} />
                  <Line type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} name="喫煙本数" />
                  {isGoalDateInRange && goalDate && (
                    <ReferenceLine
                      x={goalDate}
                      stroke="#ef4444"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      label={{ 
                        value: goalDateLabel, 
                        position: "top", 
                        fill: "#ef4444",
                        fontSize: 12
                      }}
                    />
                  )}
                  {targetCount !== null && (
                    <ReferenceLine
                      y={targetCount}
                      stroke="#10b981"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      label={{ 
                        value: `目標: ${targetCount}本`, 
                        position: "right", 
                        fill: "#10b981",
                        offset: 10
                      }}
                    />
                  )}
                  <Legend />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
      <Navigation />
    </div>
  )
}


