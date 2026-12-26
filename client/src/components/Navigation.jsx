import { LogOut, Sparkles, Wallet } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext.jsx";

export default function Navigation() {
  const { user, credits, signOut } = useAppContext();
  const navigate = useNavigate();

  function handleSignOut() {
    signOut();
    navigate("/");
  }

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Imagify home">
        <span className="brand-mark"><Sparkles size={19} /></span>
        <span>imagify<span className="brand-dot">.</span></span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Discover</NavLink>
        <NavLink to="/plans">Pricing</NavLink>
      </nav>
      <div className="nav-actions">
        {user ? (
          <>
            <Link to="/plans" className="credit-pill"><Wallet size={15} /> {credits} credits</Link>
            <span className="nav-user">Hi, {user.name.split(" ")[0]}</span>
            <button className="icon-button" onClick={handleSignOut} aria-label="Sign out" title="Sign out">
              <LogOut size={17} />
            </button>
          </>
        ) : (
          <Link to="/login" className="button button-quiet button-small">Log in <span aria-hidden="true">↗</span></Link>
        )}
      </div>
    </header>
  );
}
