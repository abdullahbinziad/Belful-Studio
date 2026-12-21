import Link from "next/link";
import { telLink, whatsappLink } from "@/content/site";
import { Phone, WhatsApp } from "./icons";

/** Sticky call / WhatsApp / quote bar on phones. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 gap-2 rounded-full border border-white/10 bg-ink/85 p-1.5 backdrop-blur-xl lg:hidden">
      <a href={telLink()} className="flex min-h-11 items-center justify-center gap-1.5 rounded-full text-sm font-medium">
        <Phone className="size-4" /> Call
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-11 items-center justify-center gap-1.5 rounded-full text-sm font-medium"
      >
        <WhatsApp className="size-4" /> WhatsApp
      </a>
      <Link href="/contact" className="flex min-h-11 items-center justify-center rounded-full bg-coral text-sm font-semibold text-ink">
        Quote
      </Link>
    </div>
  );
}
