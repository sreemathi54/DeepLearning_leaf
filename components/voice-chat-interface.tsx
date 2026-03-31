"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mic, Upload, Loader2, X } from "lucide-react"
import { useSpeechRecognition } from "@/hooks/use-speech-recognition"
import { useSpeechSynthesis } from "@/hooks/use-speech-synthesis"

interface VoiceChatInterfaceProps {
  language: "en" | "ta"
  onPrediction: (prediction: any) => void
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
}

export default function VoiceChatInterface({
  language,
  onPrediction,
  isLoading,
  setIsLoading,
}: VoiceChatInterfaceProps) {
  const languageMap = { en: "en-US", ta: "ta-IN" }
  const { transcript, isListening, startListening, stopListening, resetTranscript } = useSpeechRecognition({
    language: languageMap[language],
  })
  const { isSpeaking } = useSpeechSynthesis({ language: languageMap[language] })

  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
      setError(null)
    }
  }

  const handleAnalyze = async () => {
    if (!uploadedImage && !transcript) {
      setError(language === "en" ? "Please provide input" : "தயவுசெய்து உள்ளீடு வழங்கவும்")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const formData = new FormData()

      if (uploadedFile) {
        formData.append("image", uploadedFile)
      }
      if (transcript) {
        formData.append("transcript", transcript)
      }
      formData.append("language", language)

      const response = await fetch("/api/predict", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Prediction failed")
      }

      const prediction = await response.json()
      onPrediction(prediction)
    } catch (err) {
      setError(language === "en" ? "Failed to analyze image" : "படத்தை பகுப்பாய்வு செய்ய முடியவில்லை")
      console.error("Analysis error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const labels = {
    en: {
      title: "Voice Chat",
      recordButton: "Start Recording",
      stopButton: "Stop Recording",
      uploadImage: "Upload Image",
      analyze: "Analyze",
      transcript: "Transcript",
      noTranscript: "No transcript yet",
      clearTranscript: "Clear",
    },
    ta: {
      title: "குரல் சாட்",
      recordButton: "பதிவு செய்ய தொடங்கவும்",
      stopButton: "பதிவு நிறுத்தவும்",
      uploadImage: "படத்தை பதிவேற்றவும்",
      analyze: "பகுப்பாய்வு செய்யவும்",
      transcript: "பிரதி",
      noTranscript: "இன்னும் பிரதி இல்லை",
      clearTranscript: "அழிக்கவும்",
    },
  }

  const t = labels[language]

  return (
    <Card className="p-6 shadow-lg border-0 bg-white/95 backdrop-blur-sm">
      <h2 className="mb-6 text-2xl font-bold text-gray-900">{t.title}</h2>

      {/* Error Message */}
      {error && <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      {/* Voice Recording Section */}
      <div className="mb-6 space-y-4">
        <div className="flex gap-3">
          {!isListening ? (
            <Button
              onClick={startListening}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 shadow-md"
            >
              <Mic className="h-4 w-4" />
              {t.recordButton}
            </Button>
          ) : (
            <Button onClick={stopListening} variant="destructive" className="flex items-center gap-2 shadow-md">
              {t.stopButton}
            </Button>
          )}
        </div>

        {transcript && (
          <div className="rounded-lg bg-gradient-to-br from-green-50 to-amber-50 p-4 border border-green-200/50">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-semibold text-green-700">{t.transcript}</p>
                <p className="mt-2 text-gray-700">{transcript}</p>
              </div>
              <Button onClick={resetTranscript} variant="ghost" size="sm" className="ml-2 h-6 w-6 p-0 hover:bg-red-100">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Image Upload Section */}
      <div className="mb-6 space-y-4">
        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        <Button
          onClick={() => fileInputRef.current?.click()}
          variant="outline"
          className="flex items-center gap-2 border-green-300 hover:bg-green-50 shadow-sm"
        >
          <Upload className="h-4 w-4" />
          {t.uploadImage}
        </Button>

        {uploadedImage && (
          <div className="relative h-48 w-full overflow-hidden rounded-lg bg-gray-100 shadow-md border border-green-200/50">
            <img
              src={uploadedImage || "/placeholder.svg"}
              alt="Uploaded corn leaf"
              className="h-full w-full object-cover"
            />
            <button
              onClick={() => {
                setUploadedImage(null)
                setUploadedFile(null)
              }}
              className="absolute right-2 top-2 rounded-full bg-red-500 p-1 text-white hover:bg-red-600 shadow-md"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Analyze Button */}
      <Button
        onClick={handleAnalyze}
        disabled={isLoading || isSpeaking}
        className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg font-semibold"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {language === "en" ? "Analyzing..." : "பகுப்பாய்வு செய்யப்படுகிறது..."}
          </>
        ) : (
          t.analyze
        )}
      </Button>
    </Card>
  )
}
