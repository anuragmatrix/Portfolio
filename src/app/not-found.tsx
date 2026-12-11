import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 pt-36 pb-28 text-center">
      <p className="font-mono text-xs tracking-widest text-purple-300 uppercase">
        404 · Route Not Found
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-white">
        This page does not exist.
      </h1>
      <p className="mt-3 text-sm text-[#a1a8c2]">
        Return to Anurag Gupta&apos;s portfolio to explore Orvylio, projects,
        achievements, and credentials.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Return Home
      </Link>
    </div>
  );
}
