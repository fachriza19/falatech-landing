import { NextRequest, NextResponse } from "next/server";
import { routes } from "./lib/products";
// Optional server-side page counts. Never include unvalidated paths, headers or query strings.
export function proxy(request: NextRequest) {
  if (
    process.env.ANALYTICS_ENABLED === "true" &&
    request.method === "GET" &&
    request.headers.get("sec-fetch-dest") === "document" &&
    request.headers.get("dnt") !== "1" &&
    request.headers.get("sec-gpc") !== "1"
  ) {
    const [, lang, ...rest] = request.nextUrl.pathname.split("/");
    if (
      (lang === "en" || lang === "id") &&
      routes(lang).includes(rest.join("/"))
    )
      console.info(
        JSON.stringify({
          event: "page_view",
          lang,
          page: rest.join("/") || "home",
        }),
      );
  }
  return NextResponse.next();
}
export const config = { matcher: ["/en/:path*", "/id/:path*"] };
