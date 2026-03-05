import "./globals.css";
import ClientLayout from "./components/ClientLayout";
import { ReactNode } from "react";

export const metadata = {
  title: "AI Expense Tracker",
  description: "Track expenses with AI-powered insights",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
