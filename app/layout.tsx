import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Fractul é a fonte principal da marca (manual de identidade); no site ela entra no título do hero.
const fractul = localFont({
  src: "./fontes/Fractul-ExtraBold.otf",
  weight: "800",
  style: "normal",
  variable: "--font-fractul",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ObraLink · Aceleradora para lojas de material de construção, tintas e acabamentos",
  description:
    "A ObraLink é uma aceleradora comercial e de marketing especializada em lojas de material de construção, tintas e acabamentos. Venda real no balcão, movimento na loja física e crescimento sustentável do negócio.",
  openGraph: {
    title: "ObraLink · Aceleradora para lojas de material de construção",
    description: "Não entregamos só tráfego ou branding. Entregamos venda real no balcão, movimento na loja física e crescimento sustentável do negócio.",
    locale: "pt_BR",
    type: "website",
  },
  icons: { icon: "/img/logo-obralink-reduzido.webp" },
};

export const viewport: Viewport = {
  themeColor: "#021507",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${fractul.variable}`}>
      <body>
        {children}
        {/* só no ambiente local: script de captura do Figma (não vai para o site publicado) */}
        {process.env.NODE_ENV === "development" && <script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async />}
      </body>
    </html>
  );
}
