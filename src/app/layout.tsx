import type { Metadata } from "next";
import { ThemeProvider } from "@/features/shared/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Kauan Dantas | Desenvolvedor Full Stack",
    template: "%s | Kauan Dantas",
  },
  description: "Portfólio de Kauan Dantas, estudante de ADS e desenvolvedor full stack em formação.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: "Kauan Dantas | Desenvolvedor Full Stack",
    description: "Projetos, formação e competências técnicas.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col font-sans antialiased selection:bg-white selection:text-black">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
