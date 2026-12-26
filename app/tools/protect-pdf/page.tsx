import ToolShell from "@/components/ToolShell";
import ProtectPdf from "@/components/tools/ProtectPdf";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Protect PDF Online Free – Password Protect & Encrypt PDF",
  description:
    "Password-protect a PDF online for free with real AES-256 encryption. Set user and owner passwords entirely in your browser — no uploads, no sign-up.",
  keywords: [
    "protect pdf",
    "password protect pdf",
    "encrypt pdf online free",
    "pdf password protection",
    "secure pdf with password",
  ],
  path: "/tools/protect-pdf",
});

const h1 = "Protect PDF Online Free – Password & AES-256 Encryption";

const introParagraphs = [
  "Need to keep a PDF private? PDFMint's free protect-PDF tool applies genuine password encryption — AES-256, the current PDF standard — so the file can't be opened without the password. Set a user password for opening and an optional owner password for full control.",
  "The encryption runs entirely in your browser using open-source cryptography, so your document and your passwords never travel anywhere. That's the whole point: nobody — not even us — can read your file or recover a lost password.",
  "Choose AES-256 for maximum security in all modern readers, or RC4 128-bit if the file must open in very old PDF software. Either way, the protected file downloads instantly.",
];

const steps = [
  {
    heading: "Upload your PDF",
    text: "Drag and drop your PDF onto the upload area, or click to browse and select it from your device.",
  },
  {
    heading: "Set your passwords",
    text: "Choose a user password (asked every time the PDF opens) and optionally a different owner password for full control.",
  },
  {
    heading: "Encrypt and download",
    text: "Pick AES-256 or RC4, click protect, and download the encrypted PDF. Open it once to confirm it asks for your password.",
  },
];

const faqs = [
  {
    question: "How do I password-protect a PDF online?",
    answer:
      "Upload your PDF above, type a user password (minimum 4 characters), optionally add a different owner password, and click 'Protect PDF with password'. The encrypted file downloads immediately — open it to check it prompts for the password.",
  },
  {
    question: "What is the difference between the user and owner password?",
    answer:
      "The user password is asked every time someone opens the PDF. The owner password grants full control over the file. If you leave the owner password empty, it defaults to the user password.",
  },
  {
    question: "Is the encryption real?",
    answer:
      "Yes. The tool writes a standard PDF encryption dictionary (/V 5, AES-256) into the file, which every major reader — Adobe Acrobat, Chrome, Preview, Foxit — recognises and enforces. A lost password cannot be recovered, precisely because the encryption is genuine.",
  },
  {
    question: "Should I choose AES-256 or RC4?",
    answer:
      "Choose AES-256 — it's the current standard and the strongest option. Only pick RC4 128-bit if the file must open in very old PDF software from the 2000s; RC4 is cryptographically weaker.",
  },
  {
    question: "Can I protect a PDF that already has a password?",
    answer:
      "No. A PDF that is already encrypted must have its existing protection removed first — the tool will tell you if the file you uploaded is already protected.",
  },
  {
    question: "Are my file and passwords uploaded anywhere?",
    answer:
      "No. Encryption happens locally in your browser with open-source cryptography. Your PDF and both passwords never leave your device, which is exactly why a forgotten password can't be reset by anyone.",
  },
  {
    question: "Is it free?",
    answer:
      "Completely free, with no sign-up, no watermarks and no limits on how many PDFs you protect.",
  },
];

export default function ProtectPdfPage() {
  return (
    <ToolShell
      slug="protect-pdf"
      h1={h1}
      introParagraphs={introParagraphs}
      steps={steps}
      schemaDescription="Free online tool to password-protect a PDF with real AES-256 encryption. User and owner passwords, entirely in your browser — no uploads, no sign-up."
      faqs={faqs}
    >
      <ProtectPdf />
    </ToolShell>
  );
}
