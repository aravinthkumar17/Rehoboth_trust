"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { useLocaleContent } from "@/components/providers/site-settings-provider";
import { useLocale } from "@/i18n/use-locale";

export function WhatsAppButton() {
  const pathname = usePathname();
  const locale = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const { contact, site, common } = useLocaleContent(locale);

  if (pathname.startsWith("/admin")) return null;

  const message = common.whatsappMessageTemplate.replace(
    "{name}",
    site.shortName
  );
  const ariaLabel = common.whatsappAriaLabelTemplate.replace(
    "{name}",
    site.shortName
  );
  const href = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={
        shouldReduceMotion ? undefined : { opacity: 0, scale: 0.6, y: 20 }
      }
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
      className="fixed right-4 bottom-24 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.3)] sm:right-6 sm:bottom-6"
      aria-label={ariaLabel}
    >
      {!shouldReduceMotion && (
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-[#25D366]"
          animate={{ scale: [1, 1.6], opacity: [0.55, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />
      )}
      <WhatsAppIcon className="relative size-7" />
      <span className="sr-only"> (opens in a new tab)</span>
    </motion.a>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M16.004 3C9.374 3 4 8.374 4 15.004c0 2.489.747 4.8 2.03 6.733L4 29l7.46-1.956a11.94 11.94 0 0 0 4.544.904h.004c6.63 0 12.004-5.374 12.004-12.004C28.012 8.374 22.638 3 16.004 3Zm0 21.825h-.003a9.78 9.78 0 0 1-4.985-1.367l-.357-.213-3.428.899.915-3.342-.232-.343a9.77 9.77 0 0 1-1.497-5.225c0-5.414 4.406-9.82 9.824-9.82 2.624 0 5.09 1.023 6.944 2.879a9.76 9.76 0 0 1 2.876 6.945c0 5.414-4.406 9.82-9.824 9.82Zm5.386-7.354c-.295-.148-1.744-.86-2.015-.959-.27-.098-.467-.148-.664.148-.197.296-.76.959-.932 1.156-.172.197-.344.222-.639.074-.295-.148-1.246-.459-2.374-1.465-.877-.782-1.47-1.748-1.642-2.044-.172-.296-.018-.456.13-.603.134-.133.296-.345.443-.518.148-.172.197-.296.296-.493.099-.197.05-.37-.025-.518-.074-.148-.664-1.6-.91-2.19-.24-.576-.484-.498-.664-.507l-.566-.01c-.197 0-.518.074-.789.37-.27.296-1.034 1.01-1.034 2.463s1.059 2.856 1.206 3.053c.148.197 2.084 3.182 5.05 4.463.705.304 1.255.486 1.684.622.707.225 1.35.193 1.858.117.567-.085 1.744-.713 1.99-1.4.246-.688.246-1.277.172-1.4-.074-.123-.27-.197-.566-.345Z" />
    </svg>
  );
}
