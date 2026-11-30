import { NotFoundPage } from "@/components/pages/not-found-page";

/**
 * 404 body for the `(global)` group.
 *
 * The shared component lives in `components/pages/not-found-page.tsx` so the
 * root `app/not-found.tsx` and this one can never drift apart.
 */
export default function NotFound() {
  return <NotFoundPage />;
}
