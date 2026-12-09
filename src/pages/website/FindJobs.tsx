import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { LayoutGrid, List } from "lucide-react";
import { Button, Checkbox, EmptyState, PageLoader, Pagination, Select } from "@/components/ui";
import { FilterSection } from "@/components/common";
import { SearchBar } from "@/components/forms/SearchBar";
import { JobCard } from "@/components/cards";
import { CATEGORIES, EXPERIENCE_LEVELS, JOB_TYPES, WORK_MODES } from "@/constants";
import { useFetch } from "@/hooks/useFetch";
import { jobsApi } from "@/services";
import { cn } from "@/lib/utils";

const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

const FindJobs = () => {
  const [sp] = useSearchParams();
  const [kw, setKw] = useState(sp.get("keywords") || "");
  const [loc, setLoc] = useState(sp.get("location") || "");
  const [jobType, setJobType] = useState<string[]>([]);
  const [workMode, setWorkMode] = useState<string[]>([]);
  const [category, setCategory] = useState<string[]>(sp.get("category") ? [sp.get("category")!] : []);
  const [level, setLevel] = useState<string[]>([]);
  const [sort, setSort] = useState("latest");
  const [grid, setGrid] = useState(false);
  const [page, setPage] = useState(1);
  const [applied, setApplied] = useState({ kw, loc });

  const { data, loading } = useFetch<any>(
    () => jobsApi.list({ keywords: applied.kw, location: applied.loc, jobType, workMode, category, experienceLevel: level, sort, page, limit: 8 }),
    [applied, jobType.join(), workMode.join(), category.join(), level.join(), sort, page]
  );
  useEffect(() => { setPage(1); }, [applied, jobType.join(), workMode.join(), category.join(), level.join(), sort]);
  const f = data?.facets || {};
  const clear = () => { setJobType([]); setWorkMode([]); setCategory([]); setLevel([]); };

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-brand-100/60 py-10">
        <div className="page-container">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div><h1 className="text-4xl font-extrabold">Find <span className="text-brand-600">Jobs & Gigs</span></h1><p className="mt-1 text-ink-soft">Discover thousands of opportunities that match your skills.</p></div>
            <div className="hidden rounded-2xl bg-white px-5 py-3 text-center shadow-card sm:block"><div className="text-2xl font-extrabold text-brand-700">10,000+</div><div className="text-xs text-ink-soft">Active Jobs</div></div>
          </div>
          <SearchBar keywords={kw} onKeywords={setKw} location={loc} onLocation={setLoc} onSubmit={() => setApplied({ kw, loc })} placeholder="Job title, keywords or company"
            extra={<select value={jobType[0] || ""} onChange={(e) => setJobType(e.target.value ? [e.target.value] : [])} className="bg-transparent px-3 py-3 text-sm font-semibold outline-none"><option value="">Job Type</option>{JOB_TYPES.map((t) => <option key={t}>{t}</option>)}</select>} />
        </div>
      </section>

      <div className="page-container grid gap-6 py-8 lg:grid-cols-[260px_1fr]">
        <aside className="card h-fit p-5">
          <div className="mb-3 flex items-center justify-between"><h3 className="text-lg font-extrabold">Filters</h3><button onClick={clear} className="text-sm font-semibold text-brand-700">Clear All</button></div>
          <FilterSection title="Job Type">{JOB_TYPES.map((t) => <Checkbox key={t} label={t} count={f.jobType?.[t] ?? 0} checked={jobType.includes(t)} onChange={() => setJobType(toggle(jobType, t))} />)}</FilterSection>
          <FilterSection title="Work Mode">{WORK_MODES.map((t) => <Checkbox key={t} label={t} count={f.workMode?.[t] ?? 0} checked={workMode.includes(t)} onChange={() => setWorkMode(toggle(workMode, t))} />)}</FilterSection>
          <FilterSection title="Category">{CATEGORIES.slice(0, 6).map((c) => <Checkbox key={c.name} label={c.name} count={f.category?.[c.name] ?? 0} checked={category.includes(c.name)} onChange={() => setCategory(toggle(category, c.name))} />)}</FilterSection>
          <FilterSection title="Experience Level">{EXPERIENCE_LEVELS.map((t) => <Checkbox key={t} label={t} count={f.experienceLevel?.[t] ?? 0} checked={level.includes(t)} onChange={() => setLevel(toggle(level, t))} />)}</FilterSection>
        </aside>

        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold">{(data?.pagination?.total ?? 0).toLocaleString()} Jobs & Gigs Found</h2>
            <div className="flex items-center gap-3">
              <div className="w-44"><Select value={sort} onChange={(e) => setSort(e.target.value)} options={[{ label: "Sort by: Latest", value: "latest" }, { label: "Sort by: Budget", value: "budget" }, { label: "Sort by: Most viewed", value: "views" }]} /></div>
              <div className="flex overflow-hidden rounded-xl border border-slate-200">
                <button onClick={() => setGrid(true)} className={cn("p-2.5", grid && "bg-brand-600 text-white")} aria-label="Grid"><LayoutGrid className="h-4 w-4" /></button>
                <button onClick={() => setGrid(false)} className={cn("p-2.5", !grid && "bg-brand-600 text-white")} aria-label="List"><List className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
          {loading && !data ? <PageLoader /> : data?.data?.length ? (
            <div className={cn("gap-4", grid ? "grid md:grid-cols-2" : "space-y-4")}>{data.data.map((j: any) => <JobCard key={j._id} job={j} />)}</div>
          ) : <EmptyState title="No jobs match your filters" text="Try removing a filter or searching with different keywords." action={<Button variant="outline" onClick={clear}>Clear filters</Button>} />}
          <Pagination page={page} pages={data?.pagination?.pages || 1} onChange={setPage} />
        </div>
      </div>
    </>
  );
};
export default FindJobs;
