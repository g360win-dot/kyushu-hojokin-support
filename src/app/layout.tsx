import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "九州・山口・沖縄 総合経営法務支援プラットフォーム | 2026年改正行政書士法 完全対応",
  description:
    "九州全県・山口・沖縄を網羅する士業ネットワークのハブ。行政書士副会長監修のもと、風営法・特定技能・運送業・補助金・不動産の専門家を即座にアサイン。2026年1月施行 改正行政書士法完全対応。",
  keywords: [
    "行政書士",
    "九州",
    "福岡",
    "風営法",
    "風俗営業許可",
    "特定技能",
    "運送業",
    "補助金",
    "助成金",
    "外国人雇用",
    "農地転換",
    "中洲",
    "法務",
    "許認可",
    "緑ナンバー",
    "2024年問題",
  ],
  openGraph: {
    title: "九州・山口・沖縄 総合経営法務支援プラットフォーム",
    description:
      "行政書士副会長監修。有資格者ネットワークが経営課題を解決します。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
