import { useState } from "react";

function ShortUrlResult({ shortUrl }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setCopyError("");
    } catch {
      setCopied(false);
      setCopyError("Could not copy automatically. Select the link to copy it.");
    }
  }

  return (
    <section className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50 p-5 sm:p-6">
      <h2 className="text-lg font-bold text-slate-900">
        Your short URL
      </h2>

      <p className="mt-1 text-sm text-slate-600">
        Your link is ready to share.
      </p>

      <a
        href={shortUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 block break-all rounded-xl border border-indigo-200 bg-white p-4 text-sm font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900"
      >
        {shortUrl}
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="mt-4 w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
      >
        {copied ? "Copied!" : "Copy URL"}
      </button>

      <p aria-live="polite" className="mt-2 text-sm text-slate-600">
        {copyError || (copied ? "Link copied to clipboard." : "")}
      </p>
    </section>
  );
}

export default ShortUrlResult;