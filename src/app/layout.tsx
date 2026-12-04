import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KEVlar — CVE, CISA KEV & Lifecycle Intelligence",
  description:
    "Look up CVEs by identifier, branded name (Log4Shell, Heartbleed) or product version. Live CISA KEV exploitation status, end-of-life checks, and one-click report copy formats.",
};

// Runs in <head> before first paint to prevent FOUT:
// 1. Daily accent colour (green -> orange -> blue -> violet), previewable via ?accent=<color>|auto
// 2. Light / Dark theme (persisted in localStorage['kevlar.theme']), previewable via ?theme=light|dark
const THEME_INIT_SCRIPT = `(function(){var A=['green','orange','blue','violet'],a,t,r=document.documentElement;
try{var p=new URLSearchParams(location.search),q=p.get('accent'),qt=p.get('theme');
if(q==='auto')sessionStorage.removeItem('pk-accent');else if(A.indexOf(q)>=0)sessionStorage.setItem('pk-accent',q);
a=sessionStorage.getItem('pk-accent');
if(qt==='light'||qt==='dark')localStorage.setItem('kevlar.theme',qt);
t=localStorage.getItem('kevlar.theme')}catch(e){}
if(A.indexOf(a)<0){var d=new Date();a=A[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%A.length]}
if(a==='green')r.removeAttribute('data-accent');else r.setAttribute('data-accent',a);
var L=document.querySelectorAll('link[data-pk-icon]');
for(var i=0;i<L.length;i++)L[i].href=L[i].getAttribute('href').replace(/(favicon|icon)-(?:green|orange|blue|violet)\\./,'$1-'+a+'.');
if(t!=='light'&&t!=='dark')t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';
r.classList.toggle('dark',t==='dark');
r.setAttribute('data-theme',t)})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon-green.ico" sizes="48x48" data-pk-icon="" />
        <link rel="icon" type="image/svg+xml" href="/icon-green.svg" data-pk-icon="" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
