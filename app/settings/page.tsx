"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"

export default function SettingsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [language, setLanguage] = useState<"uz" | "ru" | "en">("en")
  const [quality, setQuality] = useState<"auto" | "480p" | "720p" | "1080p">("auto")
  const [autoplay, setAutoplay] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/login")
      return
    }
    if (user?.preferences) {
      setLanguage(user.preferences.language)
      setQuality(user.preferences.quality)
      setAutoplay(user.preferences.autoplay)
    }
  }, [user, isLoading, router])

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="loading-spinner mx-auto mt-20" />
        </main>
        <Footer />
      </div>
    )
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold mb-8">Settings</h1>
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as "uz" | "ru" | "en")}
                className="w-full bg-gray-700 border border-gray-600 text-white rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="en">English</option>
                <option value="uz">O&apos;zbek</option>
                <option value="ru">Русский</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Video Quality</label>
              <select
                value={quality}
                onChange={(e) => setQuality(e.target.value as typeof quality)}
                className="w-full bg-gray-700 border border-gray-600 text-white rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="auto">Auto</option>
                <option value="480p">480p</option>
                <option value="720p">720p</option>
                <option value="1080p">1080p</option>
              </select>
            </div>
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={autoplay}
                onChange={(e) => setAutoplay(e.target.checked)}
                className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-red-600 focus:ring-red-500"
              />
              <span className="text-gray-300">Autoplay next episode</span>
            </label>
            <div className="flex items-center space-x-4 pt-4 border-t border-gray-700">
              <Button onClick={handleSave} className="bg-red-600 hover:bg-red-700">
                Save changes
              </Button>
              {saved && <span className="text-green-400 text-sm">Saved.</span>}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
