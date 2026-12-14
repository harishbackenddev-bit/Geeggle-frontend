import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Briefcase, LayoutGrid, List, Plus } from "lucide-react";
import { Button, Checkbox, EmptyState, PageLoader, Pagination, Select } from "@/components/ui";
import { FilterSection } from "@/components/common";
import { SearchBar } from "@/components/forms/SearchBar";
import { TalentCard } from "@/components/cards";
import { CATEGORIES, EXPERIENCE_LEVELS, TALENT_TYPES } from "@/constants";
import { useFetch } from "@/hooks/useFetch";
import { talentApi } from "@/services";
import { cn } from "@/lib/utils";

const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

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
  const key = [applied.kw, applied.loc, talentType, category, level, rate, sort].join("|");

  const { data, loading } = useFetch<any>(() => talentApi.search({ keywords: applied.kw, location: applied.loc, talentType, category, experienceLevel: level, minRate: rate[0], maxRate: rate[1], sort, page, limit: 8 }), [key, page]);
  useEffect(() => { setPage(1); }, [key]);
  const f = data?.facets || {};
  const clear = () => { setTalentType([]); setCategory([]); setLevel([]); setRate(["", ""]); };
  const cats = more ? CATEGORIES : CATEGORIES.slice(0, 5);

  return (
    <>
      <section className="page-hero page-hero--search">
        <div className="container">
          <h1>Find the <span className="ui-accent">Right Talent</span><br />for Your Project</h1>
          <p>Discover skilled professionals, view their profiles, and hire instantly for any type of work.</p>
          <SearchBar keywords={kw} onKeywords={setKw} location={loc} onLocation={setLoc} onSubmit={() => setApplied({ kw, loc })} placeholder="Search talent by skills, title or keywords"
            extra={<label className="ui-searchbar__field"><Briefcase size={20} className="ui-accent" /><select value={category[0] || ""} onChange={(e) => setCategory(e.target.value ? [e.target.value] : [])}><option value="">All Categories</option>{CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}</select></label>} />
        </div>
      </section>
      <div className="container list-page">
        <aside className="ui-card filters">
          <div className="filters__head"><h3>Filters</h3><button type="button" onClick={clear} className="link-btn">Clear All</button></div>
          <FilterSection title="Talent Type">{TALENT_TYPES.map((t) => <Checkbox key={t} label={t} count={f.talentType?.[t] ?? 0} checked={talentType.includes(t)} onChange={() => setTalentType(toggle(talentType, t))} />)}</FilterSection>
          <FilterSection title="Category">
            {cats.map((c) => <Checkbox key={c.name} label={c.name} count={f.category?.[c.name] ?? 0} checked={category.includes(c.name)} onChange={() => setCategory(toggle(category, c.name))} />)}
            <button type="button" onClick={() => setMore(!more)} className="link-btn"><Plus size={16} />{more ? "Fewer" : "More"} Categories</button>
          </FilterSection>
          <FilterSection title="Experience Level">{EXPERIENCE_LEVELS.map((t) => <Checkbox key={t} label={t} count={f.experienceLevel?.[t] ?? 0} checked={level.includes(t)} onChange={() => setLevel(toggle(level, t))} />)}</FilterSection>
          <FilterSection title="Hourly Rate">
            <div className="rate-row"><input type="number" min={0} placeholder="$10" value={rate[0]} onChange={(e) => setRate([e.target.value, rate[1]])} className="ui-input" /><span>-</span><input type="number" min={0} placeholder="$100+" value={rate[1]} onChange={(e) => setRate([rate[0], e.target.value])} className="ui-input" /></div>
          </FilterSection>
        </aside>
        <div>
          <div className="results-bar">
            <h2>{(data?.pagination?.total ?? 0).toLocaleString()} Talents Found</h2>
            <div className="results-bar__tools">
              <div className="results-bar__sort"><Select value={sort} onChange={(e) => setSort(e.target.value)} options={[{ label: "Sort by: Top Rated", value: "top" }, { label: "Rate: Low to High", value: "rate_low" }, { label: "Rate: High to Low", value: "rate_high" }, { label: "Newest", value: "newest" }]} /></div>
              <div className="view-toggle">
                <button type="button" onClick={() => setGrid(true)} className={cn(grid && "is-active")} aria-label="Grid"><LayoutGrid size={16} /></button>
                <button type="button" onClick={() => setGrid(false)} className={cn(!grid && "is-active")} aria-label="List"><List size={16} /></button>
              </div>
            </div>
          </div>
          {loading && !data ? <PageLoader /> : data?.data?.length ? <div className={cn("talent-list", grid && "is-grid")}>{data.data.map((t: any) => <TalentCard key={t._id} talent={t} />)}</div>
            : <EmptyState title="No talent found" text="Adjust your filters or search terms." action={<Button variant="outline" onClick={clear}>Clear filters</Button>} />}
          <Pagination page={page} pages={data?.pagination?.pages || 1} onChange={setPage} />
        </div>
      </div>
    </>
  );
};
export default FindTalent;
