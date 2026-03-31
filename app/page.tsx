"use client"

import Link from "next/link"
import { useState } from "react"

export default function LandingPage() {
  // Initial state is already "not visible"; we can flip it on mount without an effect.
  // This avoids `react-hooks/set-state-in-effect` while keeping the same behavior.
  const [isVisible] = useState(true)

  return (
    <main className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center">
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

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-green-800 leading-tight font-poppins whitespace-nowrap">
          🌽 Corn Leaf Disease Detection System
        </h1>

        <p className="text-lg sm:text-xl lg:text-2xl text-green-700 mb-8 font-semibold font-poppins">
          A Final-Year Project: AI + Voice for Precision Agriculture
        </p>

        <p className="text-base sm:text-lg text-green-700/90 mb-12 max-w-2xl mx-auto leading-relaxed font-poppins">
          Upload a corn leaf image, get disease prediction with confidence, and listen to the result with voice output.
          Built to demonstrate practical AI, web engineering, and user-friendly UX.
        </p>

        <Link href="/login">
          <button className="inline-block px-8 sm:px-12 py-3 sm:py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-gray-900 font-bold text-base sm:text-lg rounded-full shadow-2xl hover:shadow-[0_0_30px_rgba(250,204,21,0.6)] transition-all duration-300 transform hover:scale-110 font-poppins">
            Start Analysis →
          </button>
        </Link>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-left">
          {[
            {
              title: "Accurate Detection",
              desc: "YOLO-based model predicts the likely disease from leaf images.",
            },
            {
              title: "Confidence & Severity",
              desc: "Readable confidence score with severity indicator for quick decisions.",
            },
            {
              title: "Text + Voice Result",
              desc: "Results shown as text and can be read aloud using TTS.",
            },
            {
              title: "Modern UI",
              desc: "Clean, responsive interface designed for real-world usability.",
            },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-green-100 bg-white/75 p-4 shadow-sm backdrop-blur">
              <p className="font-semibold text-gray-900">{f.title}</p>
              <p className="mt-1 text-sm text-gray-700">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
