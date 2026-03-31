import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const image = formData.get("image") as File
    const transcript = formData.get("transcript") as string
    const language = formData.get("language") as string

    if (!image && !transcript) {
      return NextResponse.json({ error: "No image or transcript provided" }, { status: 400 })
    }

    // Preferred: call your FastAPI/YOLO backend.
    // Configure with FASTAPI_URL (defaults to localhost:8000).
    const baseUrl = process.env.FASTAPI_URL || "http://127.0.0.1:8000"

    if (!image) {
      return NextResponse.json(
        { error: language === "ta" ? "படம் தேவை" : "Image is required for prediction" },
        { status: 400 },
      )
    }

    const upstreamForm = new FormData()
    // FastAPI expects key: "file"
    upstreamForm.set("file", image, image.name)

    const upstreamRes = await fetch(`${baseUrl}/predict/`, {
      method: "POST",
      body: upstreamForm,
    })

    const upstreamJson = await upstreamRes.json().catch(() => null)
    if (!upstreamRes.ok || !upstreamJson) {
      return NextResponse.json(
        { error: upstreamJson?.error || "Prediction service failed. Is FastAPI running?" },
        { status: 502 },
      )
    }

    // Map FastAPI response -> UI response
    const disease = upstreamJson?.prediction?.disease_name || "Unknown"
    const confidence = Number(upstreamJson?.prediction?.confidence ?? 0) || 0
    const severity = upstreamJson?.prediction?.severity?.toString()?.toLowerCase?.() || undefined
    const description = upstreamJson?.prediction?.description || ""
    const recommendations = Array.isArray(upstreamJson?.recommendations) ? upstreamJson.recommendations : []

    return NextResponse.json({
      disease: language === "ta" ? disease : disease,
      confidence,
      severity,
      description,
      recommendations,
      // keep a short recommendation string for older UI
      recommendation: recommendations[0] || description || (language === "ta" ? "மேலும் விவரங்களுக்கு ஆலோசனை பெறவும்." : "Consult an expert for next steps."),
    })
  } catch (error) {
    console.error("Prediction error:", error)
    return NextResponse.json({ error: "Failed to process prediction" }, { status: 500 })
  }
}
