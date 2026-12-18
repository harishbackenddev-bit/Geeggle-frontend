import { FormEvent, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SaveButton } from "@/components/cards";
import { CATEGORIES, EXPERIENCE_LEVELS, JOB_TYPES, WORK_MODES } from "@/constants";
import { useFetch, useLocations } from "@/hooks/useFetch";
import { jobsApi } from "@/services";
import { cn, formatBudget, timeAgo } from "@/lib/utils";

const toggle = (arr: string[], v: string) =>
  arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];

/** Checkbox group in the designer's markup (.filter-group). "All" checkbox is checked when nothing is selected. */
const Group = ({
  title,
  options,
  facets,
  value,
  onChange,
  allLabel,
  open = true,
}: {
  title: string;
  options: string[];
  facets?: Record<string, number>;
  value: string[];
  onChange: (v: string[]) => void;
  allLabel: string;
  open?: boolean;
}) => {
  const [show, setShow] = useState(open);
  return (
    <div className="filter-group">
      <h4 onClick={() => setShow(!show)} style={{ cursor: "pointer" }}>
        {title} <span>{show ? "⌄" : "›"}</span>
      </h4>
      {show && (
        <>
          <label>
            <input
              type="checkbox"
              checked={value.length === 0}
              onChange={() => onChange([])}
            />
            <span>{allLabel}</span>
          </label>
          {options.map((o) => (
            <label key={o}>
              <input
                type="checkbox"
                checked={value.includes(o)}
                onChange={() => onChange(toggle(value, o))}
              />
              <span>
                {o}{" "}
                {facets?.[o] !== undefined && (
                  <small>({facets[o].toLocaleString()})</small>
                )}
              </span>
            </label>
          ))}
        </>
      )}
    </div>
  );
};

const FindJobs = () => {
  const locations = useLocations();
  const [sp] = useSearchParams();
  const [kw, setKw] = useState(sp.get("keywords") || "");
  const [loc, setLoc] = useState(sp.get("location") || "");
  const [typeSel, setTypeSel] = useState("");
  const [jobType, setJobType] = useState<string[]>([]);
  const [workMode, setWorkMode] = useState<string[]>([]);
  const [category, setCategory] = useState<string[]>(
    sp.get("category") ? [sp.get("category")!] : []
  );
  const [level, setLevel] = useState<string[]>([]);
  const [sort, setSort] = useState("latest");
  const [grid, setGrid] = useState(false);
  const [page, setPage] = useState(1);
  const [applied, setApplied] = useState({ kw, loc, typeSel });

  // 👇 NEW: whole-filters-panel minimize state
  const [filtersOpen, setFiltersOpen] = useState(true);

  const types = typeSel ? [typeSel, ...jobType] : jobType;

  const { data } = useFetch<any>(
    () =>
      jobsApi.list({
        keywords: applied.kw,
        location: applied.loc,
        jobType: applied.typeSel
          ? [applied.typeSel, ...jobType]
          : jobType,
        workMode,
        category,
        experienceLevel: level,
        sort,
        page,
        limit: 8,
      }),
    [
      applied,
      jobType.join(),
      workMode.join(),
      category.join(),
      level.join(),
      sort,
      page,
    ]
  );

  useEffect(() => {
    setPage(1);
  }, [
    applied,
    jobType.join(),
    workMode.join(),
    category.join(),
    level.join(),
    sort,
  ]);

  const f = data?.facets || {};
  const pages: number = data?.pagination?.pages || 1;
  const total: number = data?.pagination?.total ?? 0;

  const clear = () => {
    setJobType([]);
    setWorkMode([]);
    setCategory([]);
    setLevel([]);
    setTypeSel("");
    setApplied((a) => ({ ...a, typeSel: "" }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setApplied({ kw, loc, typeSel });
  };

  void types;

  const nums: (number | "…")[] = [];
  for (let i = 1; i <= pages; i++)
    if (i <= 5 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
    else if (nums[nums.length - 1] !== "…") nums.push("…");

  return (
    <div className="gg-site jobs-page">
      {/* HERO */}
      <section className="jobs-hero">
        <div className="container jobs-hero-inner">
          <div className="jobs-hero-content">
            <h1>
              Find <span>Jobs & Gigs</span>
            </h1>
            <p>
              Explore full-time, part-time, freelance and remote opportunities
              from trusted employers around the world.
            </p>
          </div>
          <div className="jobs-hero-image">
            <div className="hero-shape" />
            <div className="active-jobs">
              <span className="active-jobs-icon"><img src="./assets/images/active.webp"></img></span>
              <div>
                <strong>10,000+</strong>
                <small>Active Jobs</small>
              </div>
            </div>
            <img
              src="./assets/images/find-job-banner.webp"
              alt="Professional woman working on laptop"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        </div>
      </section>

      {/* SEARCH BAR */}
      <section className="jobs-search-section">
        <div className="container">
          <form className="jobs-search" onSubmit={submit}>
            <div className="search-input">
              <span className="search-symbol">⌕</span>
              <input
                type="text"
                value={kw}
                onChange={(e) => setKw(e.target.value)}
                placeholder="Job title, skills or keywords"
              />
            </div>
            <div className="search-select">
              <span><img src="./assets/images/location.webp"></img></span>
              <select value={loc} onChange={(e) => setLoc(e.target.value)}>
                <option value="">All Locations</option>
                {locations.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
            <div className="search-select">
              <span><img src="./assets/images/job-type.webp"></img></span>
              <select
                value={typeSel}
                onChange={(e) => setTypeSel(e.target.value)}
              >
                <option value="">All Job Types</option>
                {JOB_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="search-btn">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* LISTING */}
      <section className="jobs-listing-section">
        <div className="container jobs-layout">
          <aside
            className={cn(
              "jobs-sidebar",
              !filtersOpen && "jobs-sidebar--collapsed"
            )}
          >
            <div className="filter-header">
              <h3
                onClick={() => setFiltersOpen((v) => !v)}
                style={{ cursor: "pointer" }}
                aria-expanded={filtersOpen}
              >
                ☷ Filters <span>{filtersOpen ? "⌄" : "›"}</span>
              </h3>
              <button type="button" onClick={clear}>
                Clear All
              </button>
            </div>

            {filtersOpen && (
              <form id="job-filters" onSubmit={(e) => e.preventDefault()}>
                <Group
                  title="Job Type"
                  allLabel="All Types"
                  options={JOB_TYPES}
                  facets={f.jobType}
                  value={jobType}
                  onChange={setJobType}
                />
                <Group
                  title="Work Mode"
                  allLabel="Any Mode"
                  options={WORK_MODES}
                  facets={f.workMode}
                  value={workMode}
                  onChange={setWorkMode}
                />
                <Group
                  title="Category"
                  allLabel="All Categories"
                  options={CATEGORIES.map((c) => c.name)}
                  facets={f.category}
                  value={category}
                  onChange={setCategory}
                />
                <Group
                  title="Experience Level"
                  allLabel="All Levels"
                  options={EXPERIENCE_LEVELS}
                  facets={f.experienceLevel}
                  value={level}
                  onChange={setLevel}
                />
              </form>
            )}
          </aside>

          <div className="jobs-results">
            <div className="jobs-results-header">
              <h2>{total.toLocaleString()} Jobs & Gigs Found</h2>
              <div className="jobs-sort">
                <label htmlFor="sort-jobs">Sort by:</label>
                <select
                  id="sort-jobs"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="latest">Latest</option>
                  <option value="budget">Highest Budget</option>
                  <option value="views">Most Viewed</option>
                </select>
                <div className="view-toggle">
                  <button
                    type="button"
                    aria-label="Grid view"
                    className={cn(grid && "selected")}
                    onClick={() => setGrid(true)}
                  >
                    ▦
                  </button>
                  <button
                    type="button"
                    aria-label="List view"
                    className={cn(!grid && "selected")}
                    onClick={() => setGrid(false)}
                  >
                    ☷
                  </button>
                </div>
              </div>
            </div>

            <div className={cn("job-cards", grid && "job-cards-grid")}>
              {data?.data?.map((j: any) => (
                <article className="job-card" key={j._id}>
                  <div className="job-company-icon">
                    {(j.company?.name || j.title)[0]}
                  </div>
                  <div className="job-information">
                    <h3>
                      <Link to={`/jobs/${j._id}`}>{j.title}</Link>
                    </h3>
                    <div className="job-meta">
                      <strong>
                        {j.company?.name}{" "}
                        {j.company?.verified && (
                          <span className="verified">✓</span>
                        )}
                      </strong>
                      <span>
                        {j.workMode === "Remote"
                          ? "Remote"
                          : j.location || j.workMode}
                      </span>
                      <span>
                        Posted {timeAgo(j.publishedAt || j.createdAt)}
                      </span>
                    </div>
                    <p>
                      {j.description
                        .replace(/<[^>]+>/g, " ")
                        .slice(0, 160)}
                    </p>
                    <div className="job-tags">
                      {j.skills.slice(0, 4).map((s: string) => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <div className="job-action">
                    <div className="job-salary">
                      <strong>
                        {formatBudget({ ...j, priceType: "Fixed" })}
                      </strong>
                      <small>
                        {j.priceType === "Fixed"
                          ? "Fixed Price"
                          : j.priceType}
                      </small>
                    </div>
                    <SaveButton
                      plain
                      kind="job"
                      id={j._id}
                      saved={j.saved}
                      className="bookmark"
                    />
                    <Link to={`/jobs/${j._id}`} className="apply-btn">
                      {j.applied ? "Applied" : "Apply Now"} <span>→</span>
                    </Link>
                  </div>
                </article>
              ))}

              {data && !data.data.length && (
                <p
                  style={{
                    padding: "40px 0",
                    textAlign: "center",
                    color: "var(--gray)",
                  }}
                >
                  No jobs match your filters.{" "}
                  <button
                    type="button"
                    onClick={clear}
                    style={{
                      color: "var(--green)",
                      border: 0,
                      background: "none",
                      fontWeight: 600,
                    }}
                  >
                    Clear filters
                  </button>
                </p>
              )}
            </div>

            {pages > 1 && (
              <div className="jobs-pagination">
                {nums.map((n, i) =>
                  n === "…" ? (
                    <span key={i}>...</span>
                  ) : (
                    <a
                      key={i}
                      href="#"
                      className={cn(n === page && "current")}
                      onClick={(e) => {
                        e.preventDefault();
                        setPage(n);
                      }}
                    >
                      {n}
                    </a>
                  )
                )}
                {page < pages && (
                  <a
                    href="#"
                    className="next-page"
                    onClick={(e) => {
                      e.preventDefault();
                      setPage(page + 1);
                    }}
                  >
                    ›
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FindJobs;