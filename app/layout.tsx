/**
 * Root layout.
 *
 * This file intentionally renders no markup. With route groups, Next.js
 * requires the root layout to be "group-safe": each route group provides its
 * own `<html>` element, which is what lets the localised layout set the
 * correct `lang` and `dir` on the server instead of patching it in the
 * browser. See `app/(site)/[locale]/layout.tsx` and `app/(global)/layout.tsx`.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
