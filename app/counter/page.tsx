"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Navigation } from "@/components/ui/navigation"
import { useAuth } from "@/lib/hooks/useAuth"
import { useSmokingRecord } from "@/lib/hooks/useSmokingRecord"
import { getCurrentDateString, formatDateShort, DATE_CHECK_INTERVAL } from "@/lib/utils"

export default function CounterPage() {
  const { userId } = useAuth()
  const [selectedDate, setSelectedDate] = React.useState(getCurrentDateString())
  const { count, loading, incrementCount, resetCount } = useSmokingRecord(userId, selectedDate)

  // 日付が変わった場合（深夜をまたいだ場合）、選択されている日付が今日だった場合のみ更新
  React.useEffect(() => {
    const interval = setInterval(() => {
      const now = getCurrentDateString()
      if (now !== selectedDate && selectedDate >= getCurrentDateString()) {
        setSelectedDate(now)
      }
    }, DATE_CHECK_INTERVAL)
    return () => clearInterval(interval)
  }, [selectedDate])

  const handleSmoke = async () => {
    await incrementCount()
  }

  const handleReset = async () => {
    await resetCount()
  }

  const isToday = selectedDate === getCurrentDateString()
  const dateLabel = isToday ? "今日" : formatDateShort(selectedDate)

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 pb-20">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-center text-lg">禁煙カウンター</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-6">
            <div className="w-full flex flex-col gap-2">
              <label className="text-sm font-medium">日付を選択</label>
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                max={getCurrentDateString()}
              />
            </div>
            <div className="text-5xl font-bold tracking-tight">{count}</div>
            <div className="text-sm text-muted-foreground">{dateLabel}の合計本数</div>
            <Button className="w-full" onClick={handleSmoke} disabled={loading}>
              吸った 🚬
            </Button>
            <Button 
              className="w-full" 
              variant="outline" 
              onClick={handleReset} 
              disabled={loading}
            >
              リセット
            </Button>
          </div>
        </CardContent>
      </Card>
      <Navigation />
    </div>
  )
}


