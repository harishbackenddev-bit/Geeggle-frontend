import { FormEvent, ReactNode } from "react";
import { MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui";

/** Hero search: keywords + location (+ optional extra slot e.g. category) + Search button */
export const SearchBar = ({ keywords, onKeywords, location, onLocation, extra, onSubmit, placeholder = "Search jobs, gigs or talent…", locationOptions }: {
  keywords: string; onKeywords: (v: string) => void; location: string; onLocation: (v: string) => void; extra?: ReactNode; onSubmit: () => void; placeholder?: string; locationOptions?: string[];
}) => (
  <form onSubmit={(e: FormEvent) => { e.preventDefault(); onSubmit(); }} className="ui-searchbar">
    <label className="ui-searchbar__field ui-searchbar__field--grow"><Search size={20} className="ui-muted" />
      <input value={keywords} onChange={(e) => onKeywords(e.target.value)} placeholder={placeholder} /></label>
    <span className="ui-searchbar__divider" />
    <label className="ui-searchbar__field"><MapPin size={20} className="ui-accent" />
      {locationOptions
        ? <select value={location} onChange={(e) => onLocation(e.target.value)}><option value="">All Locations</option>{locationOptions.map((o) => <option key={o}>{o}</option>)}</select>
        : <input value={location} onChange={(e) => onLocation(e.target.value)} placeholder="All Locations" className="is-narrow" />}
    </label>
    {extra}
    <Button type="submit" size="lg"><Search size={16} />Search</Button>
  </form>
);
