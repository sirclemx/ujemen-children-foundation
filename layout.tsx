import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ujemen Children Foundation",
  description: "Education, Christian discipleship and compassionate support for vulnerable children."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
