import { NextResponse } from "next/server";

export function middleware(request) {
  const url = request.nextUrl;
  const hostname = request.headers.get("host"); // e.g. "juan-kingdom.vercel.app"

  // Redirect root path only for specific domain
  if (url.pathname === "/" && hostname === "juan-kingdom.vercel.app") {
    return NextResponse.redirect(new URL("/draft", request.url));
  }

  // Link-in-bio typos: /link, /Link, /LINKS... (any case, trailing slash) go to /links
  const lower = url.pathname.toLowerCase().replace(/\/+$/, "");
  if ((lower === "/link" || lower === "/links") && url.pathname !== "/links") {
    return NextResponse.redirect(new URL("/links" + url.search, request.url), 308);
  }

  // A/B test on /links (SchoolCard.js): sticky 50/50 variant in a cookie, passed to the page as x-ab-school
  if (url.pathname === "/links") {
    const saved = request.cookies.get("ab_links_school")?.value;
    const variant = saved === "b" || saved === "c" ? saved : Math.random() < 0.5 ? "b" : "c";
    const headers = new Headers(request.headers);
    headers.set("x-ab-school", variant);
    const res = NextResponse.next({ request: { headers } });
    if (variant !== saved) res.cookies.set("ab_links_school", variant, { maxAge: 60 * 60 * 24 * 90, path: "/", sameSite: "lax" });
    res.headers.set("x-custom-path", url.pathname);
    return res;
  }

  // Add a custom header to all other responses
  const response = NextResponse.next();
  response.headers.set("x-custom-path", url.pathname);
  return response;
}

export const config = {
  matcher: ["/", "/:path*"], // Run on root and all subpaths
};
