import Header from "../components/header";
import Footer from "../components/footer";
import { Inter } from "@next/font/google";
import styles from "./style.module.css";
import "@/styles/global.css";
import React from "react";

const interFont = Inter();
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={interFont.className}>
      <body className={styles.container}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
