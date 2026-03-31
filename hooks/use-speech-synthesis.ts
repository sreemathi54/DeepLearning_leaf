"use client"

import { useState, useCallback } from "react"

interface UseSpeechSynthesisProps {
  language?: string
}

export function useSpeechSynthesis({ language = "en-US" }: UseSpeechSynthesisProps = {}) {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const speak = useCallback(
    (text: string) => {
      if (!("speechSynthesis" in window)) {
        setError("Speech Synthesis not supported in this browser")
        return
      }

      // Cancel any ongoing speech
      window.speechSynthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = language
      utterance.rate = 1
      utterance.pitch = 1
      utterance.volume = 1

      utterance.onstart = () => {
        setIsSpeaking(true)
        setError(null)
      }

      utterance.onend = () => {
        setIsSpeaking(false)
      }

      utterance.onerror = (event: any) => {
        setError(`Error: ${event.error}`)
        setIsSpeaking(false)
      }

      window.speechSynthesis.speak(utterance)
    },
    [language],
  )

  const stop = useCallback(() => {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }, [])

  return {
    isSpeaking,
    error,
    speak,
    stop,
  }
}
