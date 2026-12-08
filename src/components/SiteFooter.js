import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="footer pad">
      <div className="footer-main">
        <Link href="/">
          PROSPER
          <br />
          IDEMUDIA<span>®</span>
        </Link>
        <a href="#page-top">
          BACK TO TOP <ArrowRight size={18} />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} PROSPER IDEMUDIA</span>
        <span>DESIGNED & BUILT WITH INTENTION.</span>
        <span>NIGERIA / WORLDWIDE</span>
      </div>
    </footer>
  );
}
