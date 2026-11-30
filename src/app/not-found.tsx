import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-mono-label text-accent-primary text-xs font-semibold tracking-widest uppercase">
        404 &bull; Page Not Found
      </p>
      <h1 className="font-heading text-text-main mt-3 text-3xl font-bold sm:text-4xl">
        This page could not be found
      </h1>
      <p className="text-text-secondary mt-3 text-sm leading-relaxed sm:text-base">
        The requested portfolio page or case study does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="from-accent-primary to-accent-secondary mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r px-5 text-sm font-semibold text-white shadow-sm"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
