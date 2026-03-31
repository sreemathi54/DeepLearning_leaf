import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const username = body?.username?.toString() || ""
  const password = body?.password?.toString() || ""

  // Demo auth (final-year project): replace with real DB auth later.
  if (username !== "admin" || password !== "admin") {
    return NextResponse.json({ error: "Invalid username or password" }, { status: 401 })
  }

  const res = NextResponse.json({ ok: true })
  res.cookies.set("ch_auth", "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    // secure: true, // enable in HTTPS production
    maxAge: 60 * 60 * 8, // 8 hours
  })
  return res
}

