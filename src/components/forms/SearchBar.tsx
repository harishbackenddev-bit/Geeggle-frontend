import { FormEvent, ReactNode } from "react";
import { MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui";

/** Hero search: keywords + location (+ optional extra slot e.g. job type / category) + Search button */
export const SearchBar = ({ keywords, onKeywords, location, onLocation, extra, onSubmit, placeholder = "Search jobs, gigs or talent…", locationOptions }: {
  keywords: string; onKeywords: (v: string) => void; location: string; onLocation: (v: string) => void; extra?: ReactNode; onSubmit: () => void; placeholder?: string; locationOptions?: string[];
}) => (
  <form onSubmit={(e: FormEvent) => { e.preventDefault(); onSubmit(); }} className="flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-pop md:flex-row md:items-center md:rounded-full">
    <label className="flex flex-1 items-center gap-3 px-4"><Search className="h-5 w-5 text-ink-soft" />
      <input value={keywords} onChange={(e) => onKeywords(e.target.value)} placeholder={placeholder} className="w-full bg-transparent py-3 text-sm outline-none" /></label>
    <div className="hidden h-8 w-px bg-slate-200 md:block" />
    <label className="flex items-center gap-2 px-4"><MapPin className="h-5 w-5 text-brand-600" />
      {locationOptions
        ? <select value={location} onChange={(e) => onLocation(e.target.value)} className="bg-transparent py-3 text-sm font-semibold outline-none"><option value="">All Locations</option>{locationOptions.map((o) => <option key={o}>{o}</option>)}</select>
        : <input value={location} onChange={(e) => onLocation(e.target.value)} placeholder="All Locations" className="w-40 bg-transparent py-3 text-sm font-semibold outline-none" />}
    </label>
    {extra}
    <Button type="submit" size="lg" className="md:px-9"><Search className="h-4 w-4" />Search</Button>
  </form>
);
