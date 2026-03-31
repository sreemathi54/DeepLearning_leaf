"use client"

import { Button } from "@/components/ui/button"

interface LanguageSelectorProps {
  language: "en" | "ta"
  setLanguage: (lang: "en" | "ta") => void
}

export default function LanguageSelector({ language, setLanguage }: LanguageSelectorProps) {
  return (
    <div className="flex gap-2">
      <Button
        onClick={() => setLanguage("en")}
        variant={language === "en" ? "default" : "outline"}
        className={language === "en" ? "bg-green-600 hover:bg-green-700" : ""}
      >
        English
      </Button>
      <Button
        onClick={() => setLanguage("ta")}
        variant={language === "ta" ? "default" : "outline"}
        className={language === "ta" ? "bg-green-600 hover:bg-green-700" : ""}
      >
        தமிழ்
      </Button>
    </div>
  )
}
