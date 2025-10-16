"use client";

import NextNProgress from "nextjs-progressbar";

export default function TopProgressBar() {
  return (
    <NextNProgress
      color="#f11946"
      height={3}
      options={{ showSpinner: true }}
    />
  );
}
