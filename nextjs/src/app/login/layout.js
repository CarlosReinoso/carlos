// useSearchParams() (here or in useProtectedUser) needs a Suspense boundary, or `next build` fails to prerender this route.
import { Suspense } from "react";

export default function SuspenseLayout({ children }) {
  return <Suspense>{children}</Suspense>;
}
