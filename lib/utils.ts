import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ==================== 日付関連のユーティリティ ====================

/**
 * 現在の日付をYYYY-MM-DD形式の文字列で取得する
 * @returns 現在の日付（例: "2024-01-15"）
 */
export function getCurrentDateString(): string {
  return new Date().toISOString().slice(0, 10)
}

/**
 * 日付文字列を日本語形式（年月日）にフォーマットする
 * @param dateStr - YYYY-MM-DD形式の日付文字列
 * @returns 日本語形式の日付文字列（例: "2024年1月15日"）、空文字列の場合は空文字を返す
 */
export function formatDateJapanese(dateStr: string): string {
  if (!dateStr) return ""
  const date = new Date(dateStr)
  return date.toLocaleDateString("ja-JP", { year: "numeric", month: "long", day: "numeric" })
}

/**
 * 日付文字列を短い日本語形式（月日のみ）にフォーマットする
 * @param dateStr - YYYY-MM-DD形式の日付文字列
 * @returns 短い日本語形式の日付文字列（例: "1月15日"）、空文字列の場合は空文字を返す
 */
export function formatDateShort(dateStr: string): string {
  if (!dateStr) return ""
  const date = new Date(dateStr)
  return date.toLocaleDateString("ja-JP", { month: "long", day: "numeric" })
}

/**
 * 指定した日付までの残り日数を計算する
 * @param dateStr - YYYY-MM-DD形式の日付文字列
 * @returns 残り日数（未来の場合は正の数、過去の場合は負の数）、日付が無効な場合はnull
 */
export function calculateDaysUntil(dateStr: string): number | null {
  if (!dateStr) return null
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const target = new Date(dateStr)
  target.setHours(0, 0, 0, 0)
  const diffTime = target.getTime() - today.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

// ==================== 目標設定関連 ====================

/**
 * localStorageに保存する目標設定のキー名
 */
export const GOAL_STORAGE_KEYS = {
  goalDate: "quit_goal_date",
  dailyTarget: "quit_daily_target",
  pricePerCigarette: "quit_price_per_cigarette",
} as const

/**
 * localStorageから目標設定を読み込む
 * @returns 目標達成日、1日の目標喫煙本数、1本あたりの金額のオブジェクト、エラー時は空文字列またはデフォルト値を返す
 */
export function loadGoalSettings(): { goalDate: string; dailyTarget: string; pricePerCigarette: string } {
  try {
    const goalDate = window.localStorage.getItem(GOAL_STORAGE_KEYS.goalDate) || ""
    const dailyTarget = window.localStorage.getItem(GOAL_STORAGE_KEYS.dailyTarget) || ""
    const pricePerCigarette = window.localStorage.getItem(GOAL_STORAGE_KEYS.pricePerCigarette) || String(PRICE_PER_CIGARETTE)
    return { goalDate, dailyTarget, pricePerCigarette }
  } catch {
    return { goalDate: "", dailyTarget: "", pricePerCigarette: String(PRICE_PER_CIGARETTE) }
  }
}

/**
 * 目標設定をlocalStorageに保存する
 * @param goalDate - 目標達成日（YYYY-MM-DD形式）
 * @param dailyTarget - 1日の目標喫煙本数
 * @param pricePerCigarette - 1本あたりの金額（円）
 * @returns 保存に成功した場合はtrue、失敗した場合はfalse
 */
export function saveGoalSettings(goalDate: string, dailyTarget: string, pricePerCigarette: string): boolean {
  try {
    window.localStorage.setItem(GOAL_STORAGE_KEYS.goalDate, goalDate)
    window.localStorage.setItem(GOAL_STORAGE_KEYS.dailyTarget, dailyTarget)
    window.localStorage.setItem(GOAL_STORAGE_KEYS.pricePerCigarette, pricePerCigarette)
    return true
  } catch {
    return false
  }
}

// ==================== 定数 ====================

/** 1本あたりのタバコの価格（円） */
export const PRICE_PER_CIGARETTE = 30

/** 1日の基準喫煙本数（節約金額計算に使用） */
export const DEFAULT_DAILY_CIGARETTES = 12

/** 日付チェックの間隔（ミリ秒、1分） */
export const DATE_CHECK_INTERVAL = 60_000
