import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-white">
      <main
        id="main-content"
        className="max-w-3xl mx-auto px-5 sm:px-8 pt-12 pb-20"
      >
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 mb-3">
          Page not found
        </h1>
        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 transition-colors"
        >
          Back to about
        </Link>
      </main>
    </div>
  );
}
