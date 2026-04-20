import "./globals.css";
import AppHeader from "@/components/AppHeader";
import { Toaster } from "sonner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppHeader />
        <main className="p-6">{children}</main>
        <Toaster />
      </body>
    </html>
  );
}