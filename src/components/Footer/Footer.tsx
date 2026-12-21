import { Link } from "react-router-dom";

// const COLS = [
//   { title: "For Job Seekers", links: [["Find Jobs", "/jobs"], ["Create Profile", "/login?tab=signup"], ["Job Alerts", "/seeker/alerts"], ["Career Resources", "/help"]] },
//   { title: "For Employers", links: [["Find Talent", "/talent"], ["Post a Job", "/employer/post-job"], ["Hiring Plans", "/pricing"], ["Business Solutions", "/pricing"]] },
//   { title: "Company", links: [["About Geeggle", "/about"], ["How It Works", "/how-it-works"], ["Pricing", "/pricing"], ["Contact Us", "/contact"]] },
//   { title: "Support", links: [["Help Center", "/help"], ["Safety & Trust", "/help"], ["Community Guidelines", "/help"], ["Report an Issue", "/contact"]] },
// ];

const COLS = [
  {
    title: "For Job Seekers",
    links: [
      ["Find Jobs", "/"],
      ["Create Profile", "/"],
      ["Job Alerts", "/"],
      ["Career Resources", "/"],
    ],
  },
  {
    title: "For Employers",
    links: [
      ["Find Talent", "/"],
      ["Post a Job", "/"],
      ["Hiring Plans", "/"],
      ["Business Solutions", "/"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Geeggle", "/"],
      ["How It Works", "/"],
      ["Pricing", "/"],
      ["Contact Us", "/"],
    ],
  },
  {
    title: "Support",
    links: [
      ["Help Center", "/"],
      ["Safety & Trust", "/"],
      ["Community Guidelines", "/"],
      ["Report an Issue", "/"],
    ],
  },
];

/** Footer from the designer's HTML */
const Footer = () => (
  <div className="gg-site">
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="logo"><img src="/assets/images/geeggle-logo.webp" alt="Geeggle" /></Link>
            <p>Jobs, gigs and talent — all in one place.</p>
            <div className="social-links">
              <a href="#" aria-label="LinkedIn">
                <img src="/assets/images/linkedin.webp" alt="LinkedIn" />
              </a>

              <a href="#" aria-label="Instagram">
                <img src="/assets/images/threads.webp" alt="Instagram" />
              </a>

              <a href="#" aria-label="YouTube">
                <img src="/assets/images/youtube.webp" alt="YouTube" />
              </a>

              <a href="#" aria-label="Facebook">
                <img src="/assets/images/facebook.webp" alt="Facebook" />
              </a>

              <a href="#" aria-label="X">
                <img src="/assets/images/twitter.webp" alt="X" />
              </a>
            </div>
          </div>
          {COLS.map((c) => (
            <div className="footer-column" key={c.title}>
              <h3>{c.title}</h3>
              {c.links.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Geeggle. All rights reserved.</p>
          <div className="footer-legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Service</Link><Link to="/cookies">Cookies</Link></div>
        </div>
      </div>
    </footer>
  </div>
);
export default Footer;
