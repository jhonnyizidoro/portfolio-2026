import { NextRequest, NextResponse } from "next/server";

const LANGUAGES = ["en", "pt-br"];
const DEFAULT_LANGUAGE = "en";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lowerPathname = pathname.toLowerCase();

  const detectedLanguage = LANGUAGES.find(
    (language) =>
      lowerPathname.startsWith(`/${language}/`) ||
      lowerPathname === `/${language}`,
  );

  if (!detectedLanguage) {
    return NextResponse.redirect(
      new URL(`/${DEFAULT_LANGUAGE}${pathname}`, request.url),
    );
  }

  if (!pathname.startsWith(`/${detectedLanguage}`)) {
    return NextResponse.redirect(
      new URL(
        `/${detectedLanguage}${pathname.slice(detectedLanguage.length + 1)}`,
        request.url,
      ),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|icon|api|.*\\..*).*)"],
};
