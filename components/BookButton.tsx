import Link from "next/link";
import type { BookDetail } from "@/src/content/clinic";
import { WhatsAppIcon } from "./Icon";

export function bookHref(detail: BookDetail = {}) {
  const q = new URLSearchParams();
  if (detail.locationId) q.set("location", detail.locationId);
  if (detail.treatmentCode) q.set("treatment", detail.treatmentCode);
  const s = q.toString();
  return s ? `/book?${s}` : "/book";
}

/** Primary CTA: white pill, navy text, small green WhatsApp glyph. */
export const ctaClass =
  "inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-semibold text-navy shadow-lg ring-1 ring-navy/10 transition hover:bg-cream";

export default function BookButton({
  children, className = ctaClass, detail = {}, whatsapp = true, ariaLabel, onClick,
}: {
  children: React.ReactNode; className?: string; detail?: BookDetail;
  whatsapp?: boolean; ariaLabel?: string; onClick?: () => void;
}) {
  return (
    <Link href={bookHref(detail)} aria-label={ariaLabel} onClick={onClick} className={className}>
      {whatsapp && <span className="shrink-0 text-wa"><WhatsAppIcon size={18} /></span>}
      {children}
    </Link>
  );
}
