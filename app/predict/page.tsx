"use client"

import Link from "next/link"
import { useState } from "react"
import LanguageSelector from "@/components/language-selector"
import VoiceChatInterface from "@/components/voice-chat-interface"
import PredictionResult from "@/components/prediction-result"
import { Button } from "@/components/ui/button"

type UiPrediction = {
  disease: string
  confidence: number
  recommendation: string
  severity?: string
  description?: string
  recommendations?: string[]
}

export default function PredictPage() {
  const [language, setLanguage] = useState<"en" | "ta">("en")
  const [prediction, setPrediction] = useState<UiPrediction | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    window.location.href = "/"
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-amber-50 to-yellow-50" />

      <header className="relative border-b border-green-200/40 bg-white/75 backdrop-blur shadow-sm">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-green-700 shadow-lg">
                <span className="text-2xl">🌽</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Corn Health AI</h1>
                <p className="text-sm text-gray-600 font-medium">Disease Prediction (Image + Voice)</p>
              </div>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <LanguageSelector language={language} setLanguage={setLanguage} />
              <Button variant="outline" onClick={logout} className="border-green-200">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900">Corn Leaf Disease Detection</h2>
          <p className="mt-3 text-lg text-gray-700 max-w-2xl mx-auto">
            Upload a leaf image and optionally describe symptoms using voice. Get instant results in text and voice.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-start">
          <div className="lg:col-span-2">
            <VoiceChatInterface
              language={language}
              onPrediction={setPrediction}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            />
          </div>
          <div className="lg:col-span-1">
            {prediction ? (
              <PredictionResult prediction={prediction} language={language} />
            ) : (
              <div className="rounded-xl border border-green-100 bg-white/80 p-6 text-sm text-gray-700 shadow-sm">
                <p className="font-semibold text-gray-900">Result will appear here</p>
                <p className="mt-2 text-gray-600">
                  Tip: Try uploading a clear leaf photo (good lighting, close-up), then press <span className="font-semibold">Analyze</span>.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

