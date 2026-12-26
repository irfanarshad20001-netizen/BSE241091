import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link className="brand" to="/">
        <span className="brand-mark">✦</span><span>imagify<span className="brand-dot">.</span></span>
      </Link>
      <span>Make something wonderful.</span>
      <span>© {new Date().getFullYear()} Imagify</span>
    </footer>
  );
}
