import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, Globe, LogOut, Menu, Settings, User as UserIcon, X } from "lucide-react";
import { Avatar, Button, Logo, Popover } from "@/components/ui";
import { PUBLIC_NAV } from "@/constants/navigation";
import { useAuth, homePathFor } from "@/context/AuthContext";
import { useFetch } from "@/hooks/useFetch";
import { userApi } from "@/services";
import { cn, timeAgo } from "@/lib/utils";

const NotificationBell = () => {
  const { data, reload } = useFetch<any>(() => userApi.notifications(), []);
  const unread = data?.unread || 0;
  return (
    <Popover trigger={<span className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-100"><Bell className="h-5 w-5" />{unread > 0 && <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-red-500" />}</span>} className="w-80">
      {() => (
        <div>
          <div className="flex items-center justify-between px-3 py-2"><b>Notifications</b><button className="text-xs font-semibold text-brand-700" onClick={async () => { await userApi.readNotifications(); reload(); }}>Mark all read</button></div>
          <div className="max-h-80 overflow-y-auto">
            {(data?.data || []).length === 0 && <p className="px-3 py-6 text-center text-sm text-ink-soft">You're all caught up</p>}
            {(data?.data || []).map((n: any) => (
              <Link key={n._id} to={n.link || "#"} className={cn("block rounded-lg px-3 py-2 text-sm hover:bg-brand-50", !n.read && "bg-brand-50/60")}>
                <div className="font-semibold">{n.title}</div><div className="text-xs text-ink-mute">{timeAgo(n.createdAt)}</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </Popover>
  );
};

const UserMenu = () => {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  if (!user) return null;
  return (
    <Popover trigger={<span className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 hover:bg-slate-100"><Avatar src={user.avatar} name={user.fullName} size={36} /><span className="hidden text-sm font-semibold lg:block">{user.fullName}</span><ChevronDown className="h-4 w-4" /></span>}>
      {(close) => (
        <>
          <button onClick={() => { nav(homePathFor(user)); close(); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-brand-50"><UserIcon className="h-4 w-4" />Dashboard</button>
          <button onClick={() => { nav("/settings"); close(); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-brand-50"><Settings className="h-4 w-4" />Settings</button>
          <button onClick={async () => { await logout(); close(); nav("/"); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"><LogOut className="h-4 w-4" />Log out</button>
        </>
      )}
    </Popover>
  );
};

const Navbar = () => {
  const { isAuthenticated, user } = useAuth();
  const [open, setOpen] = useState(false);
  const links = [...PUBLIC_NAV.filter((l) => !(l.label === "Post a Job" && user?.role === "seeker"))];
  const linkCls = ({ isActive }: { isActive: boolean }) => cn("relative py-2 text-sm font-semibold transition hover:text-brand-700", isActive ? "text-brand-700 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:rounded after:bg-brand-600" : "text-ink");
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="page-container flex h-16 items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Logo />
          <nav className="hidden items-center gap-6 lg:flex">{links.map((l) => <NavLink key={l.to} to={l.to} className={linkCls}>{l.label}</NavLink>)}</nav>
        </div>
        <div className="flex items-center gap-2">
          {isAuthenticated ? (<><NotificationBell /><UserMenu /></>) : (
            <>
              <span className="mr-2 hidden items-center gap-1 text-sm font-semibold md:flex"><Globe className="h-4 w-4" />EN<ChevronDown className="h-3.5 w-3.5" /></span>
              <Link to="/login" className="hidden sm:block"><Button variant="outline" size="sm" className="px-5">Log In</Button></Link>
              <Link to="/login?tab=signup"><Button size="sm" className="px-5">Sign Up Free</Button></Link>
            </>
          )}
          <button className="ml-1 rounded-lg p-2 lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </div>
      {open && <nav className="space-y-1 border-t border-slate-100 px-4 py-3 lg:hidden">{links.map((l) => <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-brand-50">{l.label}</NavLink>)}</nav>}
    </header>
  );
};
export default Navbar;
