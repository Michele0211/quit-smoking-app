import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"

type SmokingRecord = {
  id: string
  count: number
}

/**
 * 喫煙記録を管理するカスタムフック
 * 指定した日付の喫煙記録を取得・更新・リセットする機能を提供する
 * @param userId - ユーザーID（nullの場合は何も実行しない）
 * @param date - 日付（YYYY-MM-DD形式）
 * @returns {
 *   count: その日の喫煙本数（記録がない場合は0）、
 *   loading: 処理中かどうか、
 *   incrementCount: 喫煙本数を1増やす関数（成功時true、失敗時falseを返す）、
 *   resetCount: 喫煙本数を0にリセットする関数（成功時true、失敗時falseを返す）
 * }
 */
export function useSmokingRecord(userId: string | null, date: string) {
  const [record, setRecord] = useState<SmokingRecord | null>(null)
  const [loading, setLoading] = useState(false)

  // userIdまたはdateが変更されたときに、その日の記録を取得する
  useEffect(() => {
    if (!userId || !date) {
      setRecord(null)
      return
    }

    ;(async () => {
      const { data: found, error } = await supabase
        .from("smoking_records")
        .select("id,count")
        .eq("user_id", userId)
        .eq("date", date)
        .maybeSingle()

      if (error) {
        console.error("Failed to fetch record:", error.message)
        setRecord(null)
        return
      }

      if (found) {
        setRecord({
          id: found.id as string,
          count: typeof found.count === "number" ? found.count : Number(found.count),
        })
      } else {
        setRecord(null)
      }
    })()
  }, [userId, date])

  /**
   * 喫煙本数を1増やす
   * 既に記録がある場合は更新、ない場合は新規作成する
   * @returns 成功時true、失敗時false
   */
  const incrementCount = async (): Promise<boolean> => {
    if (!userId) return false

    setLoading(true)
    try {
      const { data: found, error } = await supabase
        .from("smoking_records")
        .select("count")
        .eq("user_id", userId)
        .eq("date", date)
        .maybeSingle()

      if (error) {
        console.error("Failed to fetch record:", error.message)
        return false
      }

      if (found) {
        const newCount = found.count + 1
        const { error: updateErr } = await supabase
          .from("smoking_records")
          .update({ count: newCount })
          .eq("user_id", userId)
          .eq("date", date)

        if (updateErr) {
          console.error("Failed to update record:", updateErr.message)
          return false
        }

        setRecord({ id: record?.id || "", count: newCount })
        return true
      } else {
        const { error: insertErr } = await supabase
          .from("smoking_records")
          .insert({ user_id: userId, date, count: 1 })

        if (insertErr) {
          console.error("Failed to insert record:", insertErr.message)
          return false
        }

        setRecord({ id: "", count: 1 })
        return true
      }
    } finally {
      setLoading(false)
    }
  }

  /**
   * 喫煙本数を0にリセットする
   * 既に記録がある場合は更新、ない場合はcount=0で新規作成する
   * @returns 成功時true、失敗時false
   */
  const resetCount = async (): Promise<boolean> => {
    if (!userId) return false

    setLoading(true)
    try {
      const { data: found, error } = await supabase
        .from("smoking_records")
        .select("id")
        .eq("user_id", userId)
        .eq("date", date)
        .maybeSingle()

      if (error) {
        console.error("Failed to fetch record:", error.message)
        return false
      }

      if (found) {
        // 既存の記録を0に更新
        const { error: updateErr } = await supabase
          .from("smoking_records")
          .update({ count: 0 })
          .eq("user_id", userId)
          .eq("date", date)

        if (updateErr) {
          console.error("Failed to reset record:", updateErr.message)
          return false
        }
      } else {
        // 記録がない場合はcount=0で新規作成
        const { error: insertErr } = await supabase
          .from("smoking_records")
          .insert({ user_id: userId, date, count: 0 })

        if (insertErr) {
          console.error("Failed to insert record:", insertErr.message)
          return false
        }
      }

      setRecord({ id: found?.id || "", count: 0 })
      return true
    } finally {
      setLoading(false)
    }
  }

  return {
    count: record?.count ?? 0,
    loading,
    incrementCount,
    resetCount,
  }
}

