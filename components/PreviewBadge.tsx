// Bottom dock removed per Favour's fix. Only the preview badge remains.
export function PreviewBadge() {
  return (
    <p className="fixed left-3 top-[76px] z-[60] max-w-[72vw] rounded-full bg-ink/85 px-3 py-1.5 text-[10px] font-semibold leading-tight text-cream md:bottom-4 md:top-auto">
      Preview · Prices &amp; Details Pending Confirmation
    </p>
  );
}
