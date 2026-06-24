"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";

export function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show after 2 seconds to not distract immediately
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <a
      href="https://wa.me/919876543210" // Replace with real number
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(
        "fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 hover:bg-[#1ebe57] transition-all duration-300 flex items-center justify-center",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      )}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} />
      <span className="absolute -top-10 right-0 bg-white text-gray-800 text-xs font-bold px-3 py-1.5 rounded shadow-md whitespace-nowrap hidden md:group-hover:block">
        Chat with us
      </span>
    </a>
  );
}
