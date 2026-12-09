import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#0F172A] flex flex-col items-center justify-center px-4 text-center space-y-6">
      <span className="rounded-full bg-[#FFF0E6] px-4 py-1.5 text-xs font-semibold text-orange-600">
        404 • Page Not Found
      </span>
      <h1 className="font-display text-5xl sm:text-7xl font-extrabold tracking-tight">
        Lost in <span className="text-orange-500">Space?</span>
      </h1>
      <p className="max-w-md text-sm sm:text-base text-neutral-600">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white hover:bg-orange-500 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>
    </div>
  );
}
