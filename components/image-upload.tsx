"use client"

import type React from "react"

import { useRef } from "react"
import { Button } from "@/components/ui/button"

interface ImageUploadProps {
  onImageSelect: (file: File) => void
}

export default function ImageUpload({ onImageSelect }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      onImageSelect(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.currentTarget.classList.add("bg-green-50")
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.currentTarget.classList.remove("bg-green-50")
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.currentTarget.classList.remove("bg-green-50")
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith("image/")) {
      onImageSelect(file)
    }
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="rounded-lg border-2 border-dashed border-green-300 bg-green-50 p-8 text-center transition-colors"
    >
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
      <div className="space-y-3">
        <div className="text-4xl">📸</div>
        <p className="font-semibold text-gray-900">Drag and drop your image here</p>
        <p className="text-sm text-gray-600">or</p>
        <Button
          onClick={() => fileInputRef.current?.click()}
          variant="outline"
          className="border-green-600 text-green-600 hover:bg-green-50"
        >
          Browse Files
        </Button>
      </div>
    </div>
  )
}
