"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/ui/navigation"
import { useGoalSettings } from "@/lib/hooks/useGoalSettings"

const SAVE_MESSAGE_DURATION = 1500

export default function GoalPage() {
  const { goalDate, dailyTarget, save } = useGoalSettings()
  const [localGoalDate, setLocalGoalDate] = React.useState("")
  const [localDailyTarget, setLocalDailyTarget] = React.useState("")
  const [saved, setSaved] = React.useState(false)

  React.useEffect(() => {
    setLocalGoalDate(goalDate)
    setLocalDailyTarget(dailyTarget)
  }, [goalDate, dailyTarget])

  function handleSave() {
    if (save(localGoalDate, localDailyTarget)) {
      setSaved(true)
      const timer = setTimeout(() => setSaved(false), SAVE_MESSAGE_DURATION)
      return () => clearTimeout(timer)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center p-6 md:p-10 pb-20">
      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>目標設定</CardTitle>
          <CardDescription>禁煙（減煙）の目標を設定しましょう。</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">目標達成日</label>
              <Input
                type="date"
                value={localGoalDate}
                onChange={(e) => setLocalGoalDate(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">1日の目標喫煙本数</label>
              <Input
                type="number"
                inputMode="numeric"
                min={0}
                value={localDailyTarget}
                onChange={(e) => setLocalDailyTarget(e.target.value)}
                placeholder="例: 5"
              />
            </div>

            <Button className="w-full" onClick={handleSave} disabled={!localGoalDate || localDailyTarget === ""}>
              保存する
            </Button>

            {saved && (
              <div className="text-center text-sm text-green-600">保存しました</div>
            )}
          </div>
        </CardContent>
      </Card>
      <Navigation />
    </div>
  )
}


