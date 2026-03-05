"use client";

import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

interface ClientLayoutProps {
  children: ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <>
      {children}
      <Toaster position="top-right" />
    </>
  );
}
