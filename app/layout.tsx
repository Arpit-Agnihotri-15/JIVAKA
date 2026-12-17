import Tools from "./Tools";
import "./style.css";
import "./upgrade.css";
import Link from "next/link";
export const metadata = { title: "Jivaka | Family health vault" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* Grammarly adds body attributes before hydration. Child checks remain enabled. */}
      <body suppressHydrationWarning>
        <header className="bar wrap">
          <Link className="brand" href="/">
            ✚ Jivaka
          </Link>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/#features">Features</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/#help">FAQ</Link>
          </nav>
          <Tools />
          <Link className="pill" href="/login">
            Log in ↗
          </Link>
        </header>
        {children}
        <footer className="wrap">
          <b>Jivaka</b>
          <span>Local preview · Fictional data only</span>
          <Link href="/privacy">Privacy</Link>
          <Link href="/contact">Contact</Link>
        </footer>
      </body>
    </html>
  );
}
