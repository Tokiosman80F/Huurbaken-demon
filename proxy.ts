import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Redirects / to /nl (or /en from Accept-Language) and maps Dutch slugs to the English folders.
export default createMiddleware(routing);

export const config = {
  // Everything except API routes, Next internals, Vercel internals and files with an extension.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
