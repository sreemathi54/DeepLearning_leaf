import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protect prediction route(s)
  const isProtected = pathname.startsWith("/predict") || pathname.startsWith("/analyze")
  if (!isProtected) return NextResponse.next()

  const isAuthed = request.cookies.get("ch_auth")?.value === "1"
  if (isAuthed) return NextResponse.next()

  const loginUrl = request.nextUrl.clone()
  loginUrl.pathname = "/login"
  loginUrl.searchParams.set("next", pathname)
  return NextResponse.redirect(loginUrl)
}

export const config = {
  matcher: ["/predict/:path*", "/analyze/:path*"],
}

