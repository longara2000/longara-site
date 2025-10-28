import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Longara & Longara – Advocacia Civil e Criminal em Caçapava do Sul/RS",
  description: "Defesa técnica com atendimento humanizado. Atuação em Civil, Criminal, Empresarial, Imobiliário, Previdenciário e Trabalhista. Agende sua consulta.",
  metadataBase: new URL("https://longara.adv.br"),
  openGraph: {
    type: "website",
    title: "Longara & Longara – Advocacia Civil e Criminal",
    description: "Defesa técnica com estratégia e humanidade. Atendimento ágil e humanizado.",
    locale: "pt_BR",
    url: "https://longara.adv.br"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
