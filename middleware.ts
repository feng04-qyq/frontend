import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value
  const pathname = request.nextUrl.pathname
  const isAuthPage = pathname.startsWith("/login")
  const isProtectedPage = pathname === "/" || 
                          pathname.startsWith("/user-management")

  // 将 /dashboard 重定向到 /（因为主页面在根路径）
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    return NextResponse.redirect(new URL("/", request.url))
  }

  // 已登录用户访问登录页，重定向到首页
  if (isAuthPage && token) {
    return NextResponse.redirect(new URL("/", request.url))
  }

  // 未登录用户访问受保护页面，重定向到登录页
  if (isProtectedPage && !token) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|placeholder).*)"],
}
