"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  saveUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  spec: AmazonLinkSpec;
  label?: string;
  variant?: "primary" | "dark" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  showRegionToggle?: boolean;
}

export default function AmazonButton({
  spec,
  label = "Ver precio en Amazon",
  variant = "primary",
  size = "md",
  className = "",
  showRegionToggle = false,
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl(spec, region);
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";

  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-display font-bold transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0";
  const sizes = {
    sm: "px-3.5 py-2 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3.5 text-base",
  }[size];
  const variants = {
    primary: "bg-[#ea580c] text-white hover:bg-[#c2410c] shadow-md shadow-[#ea580c]/20",
    dark: "bg-[#081828] text-white hover:bg-[#0f2740]",
    outline:
      "border border-[#bcd4e6] bg-white text-[#0b2239] hover:border-[#0077b6] hover:bg-sky-50/50",
  }[variant];

  const toggleRegion = () => {
    const next: AmazonStoreRegion = region === "ES" ? "US" : "ES";
    setRegion(next);
    saveUserAmazonRegion(next);
  };

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        className={`${base} ${sizes} ${variants}`}
      >
        <span>{label}</span>
        <span className="rounded bg-black/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold">
          {storeName}
        </span>
      </a>
      {showRegionToggle && (
        <button
          type="button"
          onClick={toggleRegion}
          className="font-mono text-[11px] text-slate-500 underline decoration-dotted hover:text-slate-900"
          title="Cambiar tienda de Amazon (España vs USA/Latam)"
        >
          {region === "ES" ? "¿En América? Cambiar a Amazon.com" : "¿En España? Cambiar a Amazon.es"}
        </button>
      )}
    </div>
  );
}
