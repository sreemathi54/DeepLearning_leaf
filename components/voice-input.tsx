"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface VoiceInputProps {
  language: "en" | "ta"
  onTranscript: (text: string) => void
  transcript: string
}

export default function VoiceInput({ language, onTranscript, transcript }: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = language === "en" ? "en-US" : "ta-IN"

      recognitionRef.current.onstart = () => {
        setIsListening(true)
      }

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = ""
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            onTranscript(transcript)
          } else {
            interimTranscript += transcript
          }
        }
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error)
        setIsListening(false)
      }
    }
  }, [language, onTranscript])

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop()
    } else {
      recognitionRef.current?.start()
    }
  }

  const labels = {
    en: {
      startListening: "Start Listening",
      stopListening: "Stop Listening",
      listening: "Listening...",
      noTranscript: "No speech detected yet",
    },
    ta: {
      startListening: "கேட்க தொடங்கவும்",
      stopListening: "கேட்பதை நிறுத்தவும்",
      listening: "கேட்டுக்கொண்டிருக்கிறேன்...",
      noTranscript: "இன்னும் பேச்சு கண்டறியப்படவில்லை",
    },
  }

  const t = labels[language]

  return (
    <div className="space-y-4">
      <Button
        onClick={toggleListening}
        className={`w-full py-6 text-lg font-semibold ${
          isListening ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {isListening ? "🎤 " + t.listening : "🎤 " + t.startListening}
      </Button>

      {transcript && (
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-sm font-semibold text-gray-700">{language === "en" ? "You said:" : "நீங்கள் சொன்னது:"}</p>
          <p className="mt-2 text-gray-900">{transcript}</p>
        </div>
      )}
    </div>
  )
}
