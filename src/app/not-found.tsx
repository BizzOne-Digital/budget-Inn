import type { Metadata } from "next";
import Link from "next/link";
import { motel } from "@/data/motel";

export const metadata: Metadata = { title: "Page not found | Budget Inn" };

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Page not found</h1>
      <p>
        Call <a href={motel.phoneHref}>{motel.phone}</a>
      </p>
      <Link className="btn" href="/">
        Go to Budget Inn
      </Link>
    </main>
  );
}
