"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle, AlertTriangle, Volume2, VolumeX } from "lucide-react"
import { useSpeechSynthesis } from "@/hooks/use-speech-synthesis"

interface PredictionResultProps {
  prediction: {
    disease: string
    confidence: number
    recommendation: string
    severity?: string
    description?: string
    recommendations?: string[]
  }
  language: "en" | "ta"
}

export default function PredictionResult({ prediction, language }: PredictionResultProps) {
  const languageMap = { en: "en-US", ta: "ta-IN" }
  const { isSpeaking, speak, stop } = useSpeechSynthesis({ language: languageMap[language] })
  const [hasSpoken, setHasSpoken] = useState(false)

  const labels = {
    en: {
      title: "Prediction Result",
      disease: "Disease",
      confidence: "Confidence",
      recommendation: "Recommendation",
      severity: "Severity",
      readAloud: "Read Aloud",
      stop: "Stop",
    },
    ta: {
      title: "முன்னறிவிப்பு முடிவு",
      disease: "நோய்",
      confidence: "நம்பிக்கை",
      recommendation: "பரிந்துரை",
      severity: "தீவிரம்",
      readAloud: "உரத்தில் படிக்கவும்",
      stop: "நிறுத்தவும்",
    },
  }

  const t = labels[language]
  const confidencePercent = Math.round(prediction.confidence * 100)
  const recommendations = prediction.recommendations || []
  const description = prediction.description || ""

  const handleReadAloud = () => {
    if (isSpeaking) {
      stop()
      return
    }

    const recText =
      recommendations.length > 0
        ? recommendations.join(language === "en" ? ". " : ". ")
        : prediction.recommendation

    const textToSpeak = `
${language === "en" ? "Disease detected:" : "கண்டறியப்பட்ட நோய்:"} ${prediction.disease}.
${language === "en" ? "Confidence level:" : "நம்பிக்கை நிலை:"} ${confidencePercent} ${language === "en" ? "percent" : "சதவீதம்"}.
${description ? (language === "en" ? "Description:" : "விளக்கம்:") + " " + description + "." : ""}
${language === "en" ? "Recommendations:" : "பரிந்துரைகள்:"} ${recText}
    `.trim()

    speak(textToSpeak)
    setHasSpoken(true)
  }

  const getSeverityIcon = () => {
    switch (prediction.severity) {
      case "high":
        return <AlertCircle className="h-5 w-5 text-red-500" />
      case "medium":
        return <AlertTriangle className="h-5 w-5 text-orange-500" />
      default:
        return <CheckCircle className="h-5 w-5 text-green-500" />
    }
  }

  const getSeverityColor = () => {
    switch (prediction.severity) {
      case "high":
        return "bg-red-50"
      case "medium":
        return "bg-orange-50"
      default:
        return "bg-green-50"
    }
  }

  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">{t.title}</h3>
        <Button
          onClick={handleReadAloud}
          variant={isSpeaking ? "destructive" : "outline"}
          size="sm"
          className="flex items-center gap-2"
        >
          {isSpeaking ? (
            <>
              <VolumeX className="h-4 w-4" />
              {t.stop}
            </>
          ) : (
            <>
              <Volume2 className="h-4 w-4" />
              {t.readAloud}
            </>
          )}
        </Button>
      </div>

      <div className="space-y-4">
        {/* Disease */}
        <div>
          <p className="text-sm font-medium text-gray-600">{t.disease}</p>
          <div className="mt-2 flex items-center gap-2">
            {getSeverityIcon()}
            <p className="text-lg font-semibold text-gray-900">{prediction.disease}</p>
          </div>
        </div>

        {/* Confidence */}
        <div>
          <p className="text-sm font-medium text-gray-600">{t.confidence}</p>
          <div className="mt-2">
            <div className="h-2 w-full rounded-full bg-gray-200">
              <div className="h-2 rounded-full bg-green-600" style={{ width: `${confidencePercent}%` }} />
            </div>
            <p className="mt-1 text-sm text-gray-600">{confidencePercent}%</p>
          </div>
        </div>

        {/* Severity */}
        {prediction.severity && (
          <div>
            <p className="text-sm font-medium text-gray-600">{t.severity}</p>
            <div className="mt-2 inline-block rounded-full px-3 py-1 text-sm font-medium capitalize">
              <span
                className={`${
                  prediction.severity === "high"
                    ? "text-red-700"
                    : prediction.severity === "medium"
                      ? "text-orange-700"
                      : "text-green-700"
                }`}
              >
                {prediction.severity}
              </span>
            </div>
          </div>
        )}

        {/* Recommendation */}
        <div>
          <p className="text-sm font-medium text-gray-600">{t.recommendation}</p>
          <div className={`mt-2 flex items-start gap-2 rounded-lg ${getSeverityColor()} p-3`}>
            <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
            <div className="text-sm text-gray-700">
              {description ? <p className="mb-2 text-gray-700">{description}</p> : null}
              {recommendations.length > 0 ? (
                <ul className="list-disc pl-5 space-y-1">
                  {recommendations.map((rec, idx) => (
                    <li key={idx}>{rec}</li>
                  ))}
                </ul>
              ) : (
                <p>{prediction.recommendation}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
