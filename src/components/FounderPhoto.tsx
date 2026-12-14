"use client";

import React from "react";

interface FounderPhotoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function FounderPhoto({ className = "", size = "md" }: FounderPhotoProps) {
  const sizeClasses = {
    sm: "w-11 sm:w-12 h-11 sm:h-12 text-sm sm:text-base rounded-2xl",
    md: "w-16 h-16 text-xl sm:text-2xl rounded-2xl",
    lg: "w-20 sm:w-24 h-20 sm:h-24 text-2xl sm:text-3xl rounded-3xl",
  };

  return (
    <div
      role="img"
      aria-label="Parth Raval — Founder & Lead Software Engineer, Gayatri Technology"
      className={`relative overflow-hidden shrink-0 border-2 border-[#47C56E]/40 shadow-sm bg-[#091C0F] flex items-center justify-center font-display font-black text-[#86EFAC] select-none ${sizeClasses[size]} ${className}`}
    >
      PR
    </div>
  );
}
