import { useState, useEffect } from "react"
import { loadGoalSettings, saveGoalSettings } from "@/lib/utils"

/**
 * 目標設定を管理するカスタムフック
 * localStorageから目標設定を読み込み、保存する機能を提供する
 * @returns {
 *   goalDate: 目標達成日（YYYY-MM-DD形式）、
 *   dailyTarget: 1日の目標喫煙本数、
 *   save: 目標設定を保存する関数（成功時true、失敗時falseを返す）
 * }
 */
export function useGoalSettings() {
  const [goalDate, setGoalDate] = useState("")
  const [dailyTarget, setDailyTarget] = useState("")

  // コンポーネントマウント時にlocalStorageから目標設定を読み込む
  useEffect(() => {
    const settings = loadGoalSettings()
    setGoalDate(settings.goalDate)
    setDailyTarget(settings.dailyTarget)
  }, [])

  /**
   * 目標設定を保存する
   * @param newGoalDate - 新しい目標達成日
   * @param newDailyTarget - 新しい1日の目標喫煙本数
   * @returns 保存に成功した場合はtrue、失敗した場合はfalse
   */
  const save = (newGoalDate: string, newDailyTarget: string) => {
    if (saveGoalSettings(newGoalDate, newDailyTarget)) {
      setGoalDate(newGoalDate)
      setDailyTarget(newDailyTarget)
      return true
    }
    return false
  }

  return { goalDate, dailyTarget, save }
}

