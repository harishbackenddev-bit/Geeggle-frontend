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
      <section className="bg-gradient-to-br from-brand-50 to-brand-100/60 py-10">
        <div className="page-container">
          <h1 className="text-4xl font-extrabold sm:text-5xl">Find the <span className="text-brand-600">Right Talent</span><br />for Your Project</h1>
          <p className="mb-6 mt-3 max-w-md text-ink-soft">Discover skilled professionals, view their profiles, and hire instantly for any type of work.</p>
          <SearchBar keywords={kw} onKeywords={setKw} location={loc} onLocation={setLoc} onSubmit={() => setApplied({ kw, loc })} placeholder="Search talent by skills, title or keywords"
            extra={<label className="flex items-center gap-2 px-3"><Briefcase className="h-5 w-5 text-brand-600" /><select value={category[0] || ""} onChange={(e) => setCategory(e.target.value ? [e.target.value] : [])} className="bg-transparent py-3 text-sm font-semibold outline-none"><option value="">All Categories</option>{CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}</select></label>} />
        </div>
      </section>
      <div className="page-container grid gap-6 py-8 lg:grid-cols-[260px_1fr]">
        <aside className="card h-fit p-5">
          <div className="mb-3 flex items-center justify-between"><h3 className="text-lg font-extrabold">Filters</h3><button onClick={clear} className="text-sm font-semibold text-brand-700">Clear All</button></div>
          <FilterSection title="Talent Type">{TALENT_TYPES.map((t) => <Checkbox key={t} label={t} count={f.talentType?.[t] ?? 0} checked={talentType.includes(t)} onChange={() => setTalentType(toggle(talentType, t))} />)}</FilterSection>
          <FilterSection title="Category">
            {cats.map((c) => <Checkbox key={c.name} label={c.name} count={f.category?.[c.name] ?? 0} checked={category.includes(c.name)} onChange={() => setCategory(toggle(category, c.name))} />)}
            <button onClick={() => setMore(!more)} className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-brand-700"><Plus className="h-4 w-4" />{more ? "Fewer" : "More"} Categories</button>
          </FilterSection>
          <FilterSection title="Experience Level">{EXPERIENCE_LEVELS.map((t) => <Checkbox key={t} label={t} count={f.experienceLevel?.[t] ?? 0} checked={level.includes(t)} onChange={() => setLevel(toggle(level, t))} />)}</FilterSection>
          <FilterSection title="Hourly Rate">
            <div className="flex items-center gap-2"><input type="number" min={0} placeholder="$10" value={rate[0]} onChange={(e) => setRate([e.target.value, rate[1]])} className="input-base" /><span>-</span><input type="number" min={0} placeholder="$100+" value={rate[1]} onChange={(e) => setRate([rate[0], e.target.value])} className="input-base" /></div>
          </FilterSection>
        </aside>
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold">{(data?.pagination?.total ?? 0).toLocaleString()} Talents Found</h2>
            <div className="flex items-center gap-3">
              <div className="w-48"><Select value={sort} onChange={(e) => setSort(e.target.value)} options={[{ label: "Sort by: Top Rated", value: "top" }, { label: "Rate: Low to High", value: "rate_low" }, { label: "Rate: High to Low", value: "rate_high" }, { label: "Newest", value: "newest" }]} /></div>
              <div className="flex overflow-hidden rounded-xl border border-slate-200">
                <button onClick={() => setGrid(true)} className={cn("p-2.5", grid && "bg-brand-600 text-white")} aria-label="Grid"><LayoutGrid className="h-4 w-4" /></button>
                <button onClick={() => setGrid(false)} className={cn("p-2.5", !grid && "bg-brand-600 text-white")} aria-label="List"><List className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
          {loading && !data ? <PageLoader /> : data?.data?.length ? <div className={cn("gap-4", grid ? "grid md:grid-cols-2" : "space-y-4")}>{data.data.map((t: any) => <TalentCard key={t._id} talent={t} />)}</div>
            : <EmptyState title="No talent found" text="Adjust your filters or search terms." action={<Button variant="outline" onClick={clear}>Clear filters</Button>} />}
          <Pagination page={page} pages={data?.pagination?.pages || 1} onChange={setPage} />
        </div>
      </div>
    </>
  );
};
export default FindTalent;
