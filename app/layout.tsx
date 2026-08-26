import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinestMart - Let your groceries come to you",
  description:
    "Get fresh groceries online without stepping out to make delicious food with the freshest ingredients.",
};

// Runs before React hydrates so there is no flash of the wrong theme.
const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var dark = stored ? stored === 'dark' : prefersDark;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-cream dark:bg-[#14171c]">
        {children}
      </body>
    </html>
  );
}
