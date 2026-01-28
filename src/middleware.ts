import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";

const publicRoutes = [
  {
    path: "/login",
    whenAuthenticated: "redirect",
  },
] as const;

const REDIRECT_WHEN_NO_AUTHENTICATED_ROUTE = "/login";

export const middleware = async (request: NextRequest) => {
  const path = request.nextUrl.pathname;
  const publicRoute = publicRoutes.find((route) => route.path === path);

  const session = await auth();

  if (!session && publicRoute) {
    return NextResponse.next();
  }

  if (!session && !publicRoute) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = REDIRECT_WHEN_NO_AUTHENTICATED_ROUTE;
    return NextResponse.redirect(redirectUrl);
  }

  if (session && publicRoute && publicRoute.whenAuthenticated === "redirect") {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/";
    return NextResponse.redirect(redirectUrl);
  }

  if (session && !publicRoute) {
    //verificar expiração do token
    return NextResponse.next();
  }

  return NextResponse.next();
};

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
