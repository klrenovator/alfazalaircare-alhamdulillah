import { NotFoundPage } from "@/components/pages/not-found-page";

/**
 * Root 404.
 *
 * This file must exist at `app/not-found.tsx`: with multiple root layouts
 * (`(site)` and `(global)`), a 404 raised outside a route group does not
 * inherit `app/(global)/not-found.tsx` and falls back to Next's unstyled
 * default. That made the page untranslated and missing the skip link and
 * `<main>` landmark.
 *
 * `app/layout.tsx` renders no markup by design, so this page supplies its own
 * document shell with `<html>`, the correct `lang`, and the skip link.
 */
export default function RootNotFound() {
  return (
    <html lang="en-MY">
      <body className="min-h-dvh bg-[#06121f] font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#06121f]"
        >
          Skip to content
        </a>
        <div id="main-content">
          <NotFoundPage />
        </div>
        <meta name="robots" content="noindex, follow" />
      </body>
    </html>
  );
}
