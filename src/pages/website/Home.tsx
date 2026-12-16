import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFetch, useLocations } from "@/hooks/useFetch";
import { useReveal } from "@/hooks/useReveal";
import { jobsApi, talentApi } from "@/services";
import { MessageButton, SaveButton } from "@/components/cards";
import { formatBudget, initials } from "@/lib/utils";
import type { Job, User } from "@/types";

const IMG = "/assets/images";

const CATEGORY_CARDS = [
  ["development", "IT &", "Development", "IT & Development"], ["design", "Design &", "Creative", "Design & Creative"],
  ["home", "Home &", "Repairs", "Home & Repairs"], ["marketing", "Marketing", "& Sales", "Marketing & Sales"],
  ["writing", "Writing &", "Translation", "Writing & Translation"], ["education", "Education", "& Training", "Education & Training"],
  ["events", "Events &", "Photography", "Events & Photography"], ["health", "Health &", "Wellness", "Health & Wellness"],
];

const Home = () => {
  const nav = useNavigate();
  const [kw, setKw] = useState("");
  const [loc, setLoc] = useState("");
  const locations = useLocations();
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
            {/* <div className="hero-buttons">
              <Link to="/jobs" className="btn btn-green">Find Work <img src={`${IMG}/right.webp`} alt="" /></Link>
              <Link to="/talent" className="btn btn-outline">Hire Talent <img src={`${IMG}/right.webp`} alt="" /></Link>
            </div> */}

            <div className="hero-buttons">
              <Link to="/" className="btn btn-green">Find Work <img src={`${IMG}/right.webp`} alt="" /></Link>
              <Link to="/" className="btn btn-outline">Hire Talent <img src={`${IMG}/outline_img.webp`} alt="" /></Link>
            </div>
          </div>

          <div className="right_col_main">
            <img src="./assets/images/right_main.webp"/>
              <div className="right_col_hero ">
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
              <span className="search-icon"><img src="./assets/images/location.webp"></img></span>
              <select value={loc} onChange={(e) => setLoc(e.target.value)} className="search-select-plain">
                <option value="">All Locations</option>{locations.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
            <button type="submit" disabled>Search</button>
          </form>
        </div>
      </section>

      {/* CATEGORIES */}
      {/* <section>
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
      </section> */}

      <section>
        <div className="container categories">
          <div className="section-heading"><h2>Explore by Category</h2><Link to="/" className="view-all">View All Categories<img src="./assets/images/outline_img.webp"></img></Link></div>
          <div className="category-grid">
            {CATEGORY_CARDS.map(([img, a, b, name]) => (
              <Link key={img} to={`/`} className="category-card">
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
      {/* <section>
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
            )) : !lj && <p className="no-data">No jobs have been posted yet.</p>}
          </div>

          <div className="market-card">
            <div className="section-heading"><h2>Featured Talent</h2><Link to="/talent" className="view-all">View All Talent →</Link></div>
            {realTalent.length ? realTalent.map((t) => (
              <div className="talent-item" key={t._id}>
                {t.avatar ? <img src={`${import.meta.env.VITE_API_URL || "http://localhost:8000"}${t.avatar}`} alt={t.fullName} /> : <span className="avatar-fallback">{initials(t.fullName)}</span>}
                <div className="talent-details">
                  <h3><Link to={`/talent/${t._id}`}>{t.fullName}</Link> <span className="verified">●</span></h3>
                  {t.headline && <p>{t.headline}</p>}<p>{[t.country && `📍 ${t.country}`, t.hourlyRate ? `$${t.hourlyRate} / hr` : ""].filter(Boolean).join(" ")}</p>
                </div>
                <MessageButton userId={t._id} className="message-btn">☏ Message</MessageButton>
              </div>
            )) : !lt && <p className="no-data">No talent profiles available yet.</p>}
          </div>
        </div>
      </section> */}

      <section>
        <div className="container marketplace-grid">
          <div className="market-card">
            <div className="section-heading">
              <h2>Latest Jobs & Gigs</h2>
              <Link to="/" className="view-all">View All Jobs <img src="./assets/images/outline_img.webp"></img></Link>
            </div>

            {realJobs.length ? realJobs.map((j) => (
              <div className="job-item" key={j._id}>
                <div className="job-icon job-icon-letter">
                  {(j.company?.name || j.title)[0]}
                </div>
                <div className="job-details">
                  <h3><Link to="/">{j.title}</Link></h3>
                  <p>{j.workMode} {j.priceType === "Fixed" ? "Fixed Price" : j.jobType}</p>
                </div>
                <span className="price-tag">{formatBudget(j)}</span>
                <span className="bookmark">
                  <SaveButton plain kind="job" id={j._id} saved={j.saved} className="gg-save">
                    <img src={`${IMG}/save.webp`} alt="" />
                  </SaveButton>
                </span>
              </div>
            )) : !lj && <p className="no-data">No jobs have been posted yet.</p>}
          </div>

          <div className="market-card">
            <div className="section-heading">
              <h2>Featured Talent</h2>
              <Link to="/" className="view-all">View All Talent <img src="./assets/images/outline_img.webp"></img></Link>
            </div>

            {realTalent.length ? realTalent.map((t) => (
              <div className="talent-item" key={t._id}>
                {t.avatar ? (
                  <img src={`${import.meta.env.VITE_API_URL || "http://localhost:8000"}${t.avatar}`} alt={t.fullName} />
                ) : (
                  <span className="avatar-fallback">{initials(t.fullName)}</span>
                )}

                <div className="talent-details">
                  <h3>
                    <Link to="/">{t.fullName}</Link> <span className="verified">●</span>
                  </h3>
                  {t.headline && <p>{t.headline}</p>}
                  <p>{[t.country && `📍 ${t.country}`, t.hourlyRate ? `$${t.hourlyRate} / hr` : ""].filter(Boolean).join(" ")}</p>
                </div>

                <MessageButton userId={t._id} className="message-btn">☏ Message</MessageButton>
              </div>
            )) : !lt && <p className="no-data">No talent profiles available yet.</p>}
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
            <div className="cta-content">
              <p>Join Geeggle today and find the right people for any work, anywhere.</p>
              {/* <Link to="/login?tab=signup">Sign Up Free →</Link> */}
              <Link to="/">Sign Up Free <img src="/assets/images/right.webp" alt=""></img></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;
