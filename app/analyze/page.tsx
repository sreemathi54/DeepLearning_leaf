"use client"

import { useState } from "react"
import VoiceChatInterface from "@/components/voice-chat-interface"
import LanguageSelector from "@/components/language-selector"
import PredictionResult from "@/components/prediction-result"
import Link from "next/link"

export default function AnalyzePage() {
  const [language, setLanguage] = useState<"en" | "ta">("en")
  const [prediction, setPrediction] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleLanguageChange = (newLanguage: "en" | "ta") => {
    setLanguage(newLanguage)
    setPrediction(null)
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url("/corn-field-landscape-with-green-corn-plants-and-go.jpg")`,
          backgroundAttachment: "fixed",
        }}
      />

      {/* Light overlay gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50/85 via-amber-50/80 to-yellow-50/85" />

      {/* Subtle corn leaf pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%2316a34a' strokeWidth='1'%3E%3Cpath d='M50 10 Q55 30 50 50 Q45 30 50 10' /%3E%3Cpath d='M30 35 Q35 55 30 75 Q25 55 30 35' /%3E%3Cpath d='M70 35 Q75 55 70 75 Q65 55 70 35' /%3E%3Cpath d='M45 60 Q48 75 45 90 Q42 75 45 60' /%3E%3Cpath d='M55 60 Q58 75 55 90 Q52 75 55 60' /%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
        }}
      />

      {/* Header */}
      <header className="relative border-b border-green-200/30 bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-green-700 shadow-lg">
                <span className="text-2xl">🌽</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-green-700 to-amber-600 bg-clip-text text-transparent">
                  Corn Health AI
                </h1>
                <p className="text-sm text-gray-600 font-medium">Voice-Powered Disease Detection</p>
              </div>
            </Link>
            <LanguageSelector language={language} setLanguage={handleLanguageChange} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">Detect Corn Diseases with AI</h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Upload an image or describe symptoms using voice to get instant disease detection and recommendations
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 justify-center items-start">
          {/* Voice Chat Interface */}
          <div className="w-full lg:w-2/3 max-w-2xl">
            <VoiceChatInterface
              language={language}
              onPrediction={setPrediction}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            />
          </div>

          {/* Prediction Result */}
          <div className="w-full lg:w-1/3 max-w-sm">
            {prediction && <PredictionResult prediction={prediction} language={language} />}
          </div>
        </div>
      </div>
    </main>
  )
}
