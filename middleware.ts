import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  locales: ["en", "fr", "de", "es", "ar"],
  defaultLocale: "en",
  localeDetection: true,
});

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
