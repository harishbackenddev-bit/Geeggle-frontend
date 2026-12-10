import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFetch } from "@/hooks/useFetch";
import { useReveal } from "@/hooks/useReveal";
import { jobsApi, talentApi } from "@/services";
import { MessageButton, SaveButton } from "@/components/cards";
import { formatBudget } from "@/lib/utils";
import type { Job, User } from "@/types";

const IMG = "/assets/images";

const CATEGORY_CARDS = [
  ["development", "IT &", "Development", "IT & Development"], ["design", "Design &", "Creative", "Design & Creative"],
  ["home", "Home &", "Repairs", "Home & Repairs"], ["marketing", "Marketing", "& Sales", "Marketing & Sales"],
  ["writing", "Writing &", "Translation", "Writing & Translation"], ["education", "Education", "& Training", "Education & Training"],
  ["events", "Events &", "Photography", "Events & Photography"], ["health", "Health &", "Wellness", "Health & Wellness"],
];

// Shown only while the API has no jobs/talent yet (designer's sample content)
const SAMPLE_JOBS = [
  { icon: "build-a-shopify-store", title: "Build a Shopify Store", sub: "Remote Fixed Price", price: "$500 – $1,000" },
  { icon: "social-media-manager", title: "Social Media Manager", sub: "Part-time Global", price: "$400 / month" },
  { icon: "content-writer", title: "Content Writer (10 Articles)", sub: "Remote Flexible", price: "$150" },
];
const SAMPLE_TALENT = [
  { name: "Aarav Sharma", title: "Full Stack Developer", meta: "India $30 / hr", img: "https://i.pravatar.cc/100?img=12" },
  { name: "Melissa Roy", title: "UI/UX Designer", meta: "Canada $40 / hr", img: "https://i.pravatar.cc/100?img=47" },
  { name: "Rahul Mehta", title: "Digital Marketing Expert", meta: "India $25 / hr", img: "https://i.pravatar.cc/100?img=11" },
];

const Home = () => {
  const nav = useNavigate();
  const [kw, setKw] = useState("");
  const [loc, setLoc] = useState("");
  const { data: jobs, loading: lj } = useFetch<{ data: Job[] }>(() => jobsApi.home(), []);
  const { data: talent, loading: lt } = useFetch<{ data: User[] }>(() => talentApi.featured(), []);
  useReveal([".search-wrapper", ".how-title", ".category-card", ".step", ".market-card", ".job-item", ".talent-item", ".benefit", ".cta-banner"], [lj, lt]);
  const submit = (e: FormEvent) => { e.preventDefault(); nav(`/jobs?keywords=${encodeURIComponent(kw)}&location=${encodeURIComponent(loc)}`); };
  const realJobs = jobs?.data || [];
  const realTalent = talent?.data || [];

  return (
    <div className="gg-site">
      {/* HERO */}
      <section className="banner-main">
        <div className="container hero">
          <div className="hero-content">
            <h1>Good work starts<br />with a <span>connection.</span></h1>
            <p>One account. Any skill. Any location.<br />Find work, hire talent and get things done –<br />locally or anywhere in the world.</p>
            <div className="hero-buttons">
              <Link to="/jobs" className="btn btn-green">Find Work <img src={`${IMG}/right.webp`} alt="" /></Link>
              <Link to="/talent" className="btn btn-outline">Hire Talent <img src={`${IMG}/right.webp`} alt="" /></Link>
            </div>
          </div>
          <div className="right_col_main">
            <img src="/assets/images/right_main.webp"></img>
            <div className="right_col_hero">
              <img src={`${IMG}/hero_1.webp`} alt="" /><img src={`${IMG}/hero_2.webp`} alt="" /><img src={`${IMG}/hero_3.webp`} alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH */}
      <section>
        <div className="container search-wrapper">
          <form className="search-bar" onSubmit={submit}>
            <div className="search-field">
              <span className="search-icon">⌕</span>
              <input type="search" value={kw} onChange={(e) => setKw(e.target.value)} placeholder="Search for jobs, gigs or talent (e.g. designer, electrician, writer)" />
            </div>
            <div className="search-field location-field">
              <span className="search-icon">♧</span>
              <select value={loc} onChange={(e) => setLoc(e.target.value)} style={{ border: 0, outline: 0, background: "transparent", font: "inherit", width: "100%" }}>
                <option value="">All Locations</option><option>India</option><option>Canada</option><option>United States</option>
              </select>
            </div>
            <button type="submit">Search</button>
          </form>
        </div>
      </section>

      {/* CATEGORIES */}
      <section>
        <div className="container categories">
          <div className="section-heading"><h2>Explore by Category</h2><Link to="/jobs" className="view-all">View All Categories →</Link></div>
          <div className="category-grid">
            {CATEGORY_CARDS.map(([img, a, b, name]) => (
              <Link key={img} to={`/jobs?category=${encodeURIComponent(name)}`} className="category-card">
                <span className="category-icon"><img src={`${IMG}/${img}.webp`} alt="" /></span>
                <h4>{a}<br />{b}</h4>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section>
        <div className="container">
          <div className="how-section">
            <div className="how-title"><h2>How<br /><span>Geeggle</span><br />Works</h2></div>
            {[["profile", "Create Your Profile", "Sign up in seconds and showcase your skills."], ["work", "Post or Find Work", "List a job or explore opportunities that match you."], ["hire", "Connect & Hire", "Chat, agree on terms and complete the work."]].map(([img, t, d]) => (
              <div className="step" key={img}><div className="step-top"><img src={`${IMG}/${img}.webp`} alt="" /></div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* JOBS AND TALENT */}
      <section>
        <div className="container marketplace-grid">
          <div className="market-card">
            <div className="section-heading"><h2>Latest Jobs & Gigs</h2><Link to="/jobs" className="view-all">View All Jobs →</Link></div>
            {realJobs.length ? realJobs.map((j) => (
              <div className="job-item" key={j._id}>
                <div className="job-icon job-icon-letter">{(j.company?.name || j.title)[0]}</div>
                <div className="job-details"><h3><Link to={`/jobs/${j._id}`}>{j.title}</Link></h3><p>{j.workMode} {j.priceType === "Fixed" ? "Fixed Price" : j.jobType}</p></div>
                <span className="price-tag">{formatBudget(j)}</span>
                <span className="bookmark"><SaveButton plain kind="job" id={j._id} saved={j.saved} className="gg-save"><img src={`${IMG}/user_main.webp`} alt="" /></SaveButton></span>
              </div>
            )) : !lj && SAMPLE_JOBS.map((j) => (
              <div className="job-item" key={j.title}>
                <div className="job-icon"><img src={`${IMG}/${j.icon}.webp`} alt="" /></div>
                <div className="job-details"><h3>{j.title}</h3><p>{j.sub}</p></div>
                <span className="price-tag">{j.price}</span>
                <span className="bookmark"><img src={`${IMG}/user_main.webp`} alt="" /></span>
              </div>
            ))}
          </div>

          <div className="market-card">
            <div className="section-heading"><h2>Featured Talent</h2><Link to="/talent" className="view-all">View All Talent →</Link></div>
            {realTalent.length ? realTalent.map((t) => (
              <div className="talent-item" key={t._id}>
                <img src={t.avatar ? `${import.meta.env.VITE_API_URL || "http://localhost:8000"}${t.avatar}` : `https://ui-avatars.com/api/?background=078c20&color=fff&name=${encodeURIComponent(t.fullName)}`} alt={t.fullName} />
                <div className="talent-details">
                  <h3><Link to={`/talent/${t._id}`}>{t.fullName}</Link> <span className="verified">●</span></h3>
                  <p>{t.headline}</p><p>📍 {t.country} ${t.hourlyRate} / hr</p>
                </div>
                <MessageButton userId={t._id} className="message-btn">☏ Message</MessageButton>
              </div>
            )) : !lt && SAMPLE_TALENT.map((t) => (
              <div className="talent-item" key={t.name}>
                <img src={t.img} alt={t.name} />
                <div className="talent-details"><h3>{t.name} <span className="verified">●</span></h3><p>{t.title}</p><p>📍 {t.meta}</p></div>
                <Link to="/login" className="message-btn">☏ Message</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section>
        <div className="container">
          <div className="benefits">
            {[["safe-&-secure", "Safe & Secure", "Your data stays protected"], ["quick-&-easy", "Quick & Easy", "Post, find and connect fast"], ["local-&-global", "Local & Global", "Opportunities near or far"], ["direct-communication", "Direct Communication", "Chat and collaborate easily"], ["verified", "Verified Profiles", "Hire & work with confidence"]].map(([img, t, d]) => (
              <div className="benefit" key={t}><span className="benefit-icon"><img src={`${IMG}/${img}.webp`} alt="" /></span><div><h4>{t}</h4><p>{d}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section>
        <div className="container">
          <div className="cta-banner">
            <h2>Local talent.<br />Global opportunities.</h2>
            <div className="cta-globe"><img src={`${IMG}/globe.webp`} alt="" /></div>
            <div className="cta-content"><p>Join Geeggle today and find the right people for any work, anywhere.</p><Link to="/login?tab=signup">Sign Up Free →</Link></div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;
