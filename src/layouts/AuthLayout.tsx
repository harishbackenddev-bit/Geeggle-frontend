import { Outlet, Link } from "react-router-dom";
import { Logo } from "@/components/ui";

const AuthLayout = () => (
  <div className="auth-layout">
    <div className="auth-layout__content">
      <Link to="/" className="btn btn-green">
        <img src="/assets/images/geeggle-logo.webp" alt="Join Geeggle" className="auth-layout__logo" />
      </Link>
      <h1>Join <span className="highlight">Geeggle</span></h1>
      <p className="auth-layout__contentpara">Find great work, hire skilled talent, and grow your business - all in one place.</p>
      <img src="/assets/images/login-page-image.webp" alt="Join Geeggle" className="auth-layout__image" />
      <ul className="auth-layout__features">
        <li className="auth-layout__feature"><img src="/assets/images/shield.png" alt="Verified Profiles" /> Verified <br></br>Profiles</li>
        <li className="auth-layout__feature"><img src="/assets/images/thunder.png" alt="Quick & Easy" /> Quick <br></br>& Easy</li>
        <li className="auth-layout__feature"><img src="/assets/images/user.png" alt="Trusted Community" /> Trusted <br></br>Community</li>
      </ul>
    </div>
    <div className="auth-layout__box"><Outlet /></div>
  </div>
);
export default AuthLayout;
