"use client";

import { useState } from "react";
import FileDropzone from "@/components/FileDropzone";
import {
  readFileAsBytes,
  downloadBytes,
  baseName,
  formatBytes,
} from "@/lib/pdf-helpers";

const btnPrimary =
  "w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50";
const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200";
const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

type Algorithm = "AES-256" | "RC4";

export default function ProtectPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [userPassword, setUserPassword] = useState("");
  const [ownerPassword, setOwnerPassword] = useState("");
  const [algorithm, setAlgorithm] = useState<Algorithm>("AES-256");
  const [showUser, setShowUser] = useState(false);
  const [showOwner, setShowOwner] = useState(false);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const onFile = (incoming: File[]) => {
    setError(null);
    setDone(false);
    setFile(incoming[0]);
  };

  const protect = async () => {
    if (!file || working) return;
    setWorking(true);
    setError(null);
    setDone(false);
    try {
      if (userPassword.length < 4) {
        throw new Error("The user password must be at least 4 characters long.");
      }
      // Dynamic import keeps the crypto code out of the initial page bundle.
      const { encryptPDF } = await import(
        "@pdfsmaller/pdf-encrypt"
      );
      const bytes = await readFileAsBytes(file);
      const encrypted = await encryptPDF(bytes, userPassword, {
        ownerPassword: ownerPassword || undefined,
        algorithm,
      });
      downloadBytes(encrypted, `${baseName(file.name)}-protected.pdf`);
      setDone(true);
    } catch (e) {
      if (e && typeof e === "object" && "code" in e && (e as { code: string }).code === "ALREADY_ENCRYPTED") {
        setError(
          "This PDF is already password-protected. Remove the existing protection first, then protect it again."
        );
      } else if (e instanceof Error && /subtle|crypto/i.test(e.message)) {
        setError(
          "AES-256 needs a secure (HTTPS) connection. You're seeing this because the crypto API isn't available — try the RC4 128-bit option instead."
        );
      } else {
        setError(
          e instanceof Error
            ? e.message
            : "Something went wrong while protecting the PDF."
        );
      }
    } finally {
      setWorking(false);
    }
  };

  return (
    <div className="space-y-5">
      <FileDropzone
        accept="application/pdf,.pdf"
        onFiles={onFile}
        hint="One PDF file — output is a password-protected PDF"
      />

      {file && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          <span className="font-semibold text-slate-900">{file.name}</span> —{" "}
          {formatBytes(file.size)}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pp-user" className={labelClass}>
            User password (to open)
          </label>
          <div className="relative">
            <input
              id="pp-user"
              type={showUser ? "text" : "password"}
              value={userPassword}
              onChange={(e) => setUserPassword(e.target.value)}
              placeholder="At least 4 characters"
              autoComplete="new-password"
              className={`${inputClass} pr-16`}
            />
            <button
              type="button"
              onClick={() => setShowUser((s) => !s)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-xs font-semibold text-slate-500 hover:text-emerald-700"
            >
              {showUser ? "Hide" : "Show"}
            </button>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">
            Anyone opening the PDF will be asked for this password.
          </p>
        </div>
        <div>
          <label htmlFor="pp-owner" className={labelClass}>
            Owner password (optional)
          </label>
          <div className="relative">
            <input
              id="pp-owner"
              type={showOwner ? "text" : "password"}
              value={ownerPassword}
              onChange={(e) => setOwnerPassword(e.target.value)}
              placeholder="Defaults to the user password"
              autoComplete="new-password"
              className={`${inputClass} pr-16`}
            />
            <button
              type="button"
              onClick={() => setShowOwner((s) => !s)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-xs font-semibold text-slate-500 hover:text-emerald-700"
            >
              {showOwner ? "Hide" : "Show"}
            </button>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">
            Grants full control; leave empty to reuse the user password.
          </p>
        </div>
      </div>

      <div>
        <label htmlFor="pp-algo" className={labelClass}>
          Encryption algorithm
        </label>
        <select
          id="pp-algo"
          value={algorithm}
          onChange={(e) => setAlgorithm(e.target.value as Algorithm)}
          className={inputClass}
        >
          <option value="AES-256">AES-256 — strongest, works in all modern readers</option>
          <option value="RC4">RC4 128-bit — for very old PDF readers</option>
        </select>
        <p className="mt-1.5 text-xs text-slate-500">
          AES-256 is the current PDF standard. RC4 is weaker but opens in legacy
          software from the 2000s.
        </p>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        <strong className="font-semibold">Keep your password safe.</strong> The
        encryption is real — a lost password cannot be recovered by us or anyone
        else, because the file never leaves your browser.
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {done && (
        <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Protected PDF downloaded. Open it to confirm it asks for your password.
        </p>
      )}

      <button
        type="button"
        onClick={protect}
        disabled={!file || working}
        className={btnPrimary}
      >
        {working ? "Encrypting…" : "Protect PDF with password"}
      </button>
    </div>
  );
}
