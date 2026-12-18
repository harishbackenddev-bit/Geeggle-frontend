import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Briefcase, LayoutGrid, List, Plus } from "lucide-react";
import { Button, Checkbox, EmptyState, PageLoader, Pagination, Select } from "@/components/ui";
import { SearchBar } from "@/components/forms/SearchBar";
import { TalentCard } from "@/components/cards";
import { CATEGORIES, EXPERIENCE_LEVELS, TALENT_TYPES } from "@/constants";
import { useFetch } from "@/hooks/useFetch";
import { talentApi } from "@/services";
import { cn } from "@/lib/utils";

const toggle = (arr: string[], v: string) =>
  arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];

/** Same collapsible group style as FindJobs (.filter-group) */
const Group = ({
  title,
  options,
  facets,
  value,
  onChange,
  allLabel,
  open = true,
  children,
}: {
  title: string;
  options?: string[];
  facets?: Record<string, number>;
  value?: string[];
  onChange?: (v: string[]) => void;
  allLabel?: string;
  open?: boolean;
  children?: React.ReactNode;
}) => {
  const [show, setShow] = useState(open);
  return (
    <div className="filter-group">
      <h4 onClick={() => setShow(!show)} style={{ cursor: "pointer" }}>
        {title} <span>{show ? "⌄" : "›"}</span>
      </h4>
      {show && (
        <>
          {options && value && onChange && (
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
          {children}
        </>
      )}
    </div>
  );
};

const FindTalent = () => {
  const [sp] = useSearchParams();
  const [kw, setKw] = useState(sp.get("keywords") || "");
  const [loc, setLoc] = useState(sp.get("location") || "");
  const [talentType, setTalentType] = useState<string[]>([]);
  const [category, setCategory] = useState<string[]>([]);
  const [level, setLevel] = useState<string[]>([]);
  const [rate, setRate] = useState<[string, string]>(["", ""]);
  const [sort, setSort] = useState("top");
  const [grid, setGrid] = useState(false);
  const [more, setMore] = useState(false);
  const [page, setPage] = useState(1);
  const [applied, setApplied] = useState({ kw, loc });

  //  whole-filters-panel minimize state
  const [filtersOpen, setFiltersOpen] = useState(true);

  const key = [applied.kw, applied.loc, talentType, category, level, rate, sort].join("|");

  const { data, loading } = useFetch<any>(
    () =>
      talentApi.search({
        keywords: applied.kw,
        location: applied.loc,
        talentType,
        category,
        experienceLevel: level,
        minRate: rate[0],
        maxRate: rate[1],
        sort,
        page,
        limit: 8,
      }),
    [key, page]
  );

  useEffect(() => {
    setPage(1);
  }, [key]);

  const f = data?.facets || {};

  const clear = () => {
    setTalentType([]);
    setCategory([]);
    setLevel([]);
    setRate(["", ""]);
  };

  const cats = more ? CATEGORIES.map((c) => c.name) : CATEGORIES.slice(0, 5).map((c) => c.name);

  return (
    <>
      <section className="page-hero page-hero--search">
        <div className="container">
          <h1>
            Find the <span className="ui-accent">Right Talent</span>
            <br />
            for Your Project
          </h1>
          <p>
            Discover skilled professionals, view their profiles, and hire
            instantly for any type of work.
          </p>
          <SearchBar
            keywords={kw}
            onKeywords={setKw}
            location={loc}
            onLocation={setLoc}
            onSubmit={() => setApplied({ kw, loc })}
            placeholder="Search talent by skills, title or keywords"
            extra={
              <label className="ui-searchbar__field">
                <Briefcase size={20} className="ui-accent" />
                <select
                  value={category[0] || ""}
                  onChange={(e) =>
                    setCategory(e.target.value ? [e.target.value] : [])
                  }
                >
                  <option value="">All Categories</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.name}>{c.name}</option>
                  ))}
                </select>
              </label>
            }
          />
        </div>
      </section>

      <div className="container list-page">
        <aside
          className={cn(
            "ui-card filters",
            !filtersOpen && "filters--collapsed"
          )}
        >
          {/*  Same header style as FindJobs */}
          <div className="filter-header">
            <h3
              onClick={() => setFiltersOpen((v) => !v)}
              style={{ cursor: "pointer" }}
              aria-expanded={filtersOpen}
            >
              ☷ Filters <span>{filtersOpen ? "⌄" : "›"}</span>
            </h3>
            <button type="button" onClick={clear} className="link-btn">
              Clear All
            </button>
          </div>

          {filtersOpen && (
            <form id="talent-filters" onSubmit={(e) => e.preventDefault()}>
              <Group
                title="Talent Type"
                allLabel="All Types"
                options={TALENT_TYPES}
                facets={f.talentType}
                value={talentType}
                onChange={setTalentType}
              />

              <Group
                title="Category"
                allLabel="All Categories"
                options={cats}
                facets={f.category}
                value={category}
                onChange={setCategory}
              >
                <button
                  type="button"
                  onClick={() => setMore(!more)}
                  className="link-btn"
                >
                  <Plus size={16} />
                  {more ? "Fewer" : "More"} Categories
                </button>
              </Group>

              <Group
                title="Experience Level"
                allLabel="All Levels"
                options={EXPERIENCE_LEVELS}
                facets={f.experienceLevel}
                value={level}
                onChange={setLevel}
              />

              <Group title="Hourly Rate">
                <div className="rate-row">
                  <input
                    type="number"
                    min={0}
                    placeholder="$10"
                    value={rate[0]}
                    onChange={(e) => setRate([e.target.value, rate[1]])}
                    className="ui-input"
                  />
                  <span>-</span>
                  <input
                    type="number"
                    min={0}
                    placeholder="$100+"
                    value={rate[1]}
                    onChange={(e) => setRate([rate[0], e.target.value])}
                    className="ui-input"
                  />
                </div>
              </Group>
            </form>
          )}
        </aside>

        <div>
          <div className="results-bar">
            <h2>
              {(data?.pagination?.total ?? 0).toLocaleString()} Talents Found
            </h2>
            <div className="results-bar__tools">
              <div className="results-bar__sort">
                <Select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  options={[
                    { label: "Sort by: Top Rated", value: "top" },
                    { label: "Rate: Low to High", value: "rate_low" },
                    { label: "Rate: High to Low", value: "rate_high" },
                    { label: "Newest", value: "newest" },
                  ]}
                />
              </div>
              <div className="view-toggle">
                <button
                  type="button"
                  onClick={() => setGrid(true)}
                  className={cn(grid && "is-active")}
                  aria-label="Grid"
                >
                  <LayoutGrid size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setGrid(false)}
                  className={cn(!grid && "is-active")}
                  aria-label="List"
                >
                  <List size={16} />
                </button>
              </div>
            </div>
          </div>

          {loading && !data ? (
            <PageLoader />
          ) : data?.data?.length ? (
            <div className={cn("talent-list", grid && "is-grid")}>
              {data.data.map((t: any) => (
                <TalentCard key={t._id} talent={t} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No talent found"
              text="Adjust your filters or search terms."
              action={
                <Button variant="outline" onClick={clear}>
                  Clear filters
                </Button>
              }
            />
          )}

          <Pagination
            page={page}
            pages={data?.pagination?.pages || 1}
            onChange={setPage}
          />
        </div>
      </div>
    </>
  );
};

export default FindTalent;