import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, LogOut, Settings, User as UserIcon } from "lucide-react";
import { Avatar, Popover } from "@/components/ui";
import { PUBLIC_NAV } from "@/constants/navigation";
import { useAuth, homePathFor } from "@/context/AuthContext";
import { useFetch } from "@/hooks/useFetch";
import { userApi } from "@/services";
import { cn, timeAgo } from "@/lib/utils";

const NotificationBell = () => {
  const { data, reload } = useFetch<any>(() => userApi.notifications(), []);
  const unread = data?.unread || 0;
  return (
    <Popover trigger={<span className="gg-icon-btn"><Bell size={20} />{unread > 0 && <i className="gg-dot" />}</span>} className="gg-popover">
      {() => (
        <div>
          <div className="gg-pop-head"><b>Notifications</b><button onClick={async () => { await userApi.readNotifications(); reload(); }}>Mark all read</button></div>
          <div className="gg-pop-list">
            {(data?.data || []).length === 0 && <div className="gg-pop-empty">You're all caught up</div>}
            {(data?.data || []).map((n: any) => (
              <Link key={n._id} to={n.link || "#"} className={cn("gg-pop-item", !n.read && "unread")}>
                <b>{n.title}</b><small>{timeAgo(n.createdAt)}</small>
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
    <Popover trigger={<span className="gg-user"><Avatar src={user.avatar} name={user.fullName} size={36} /><span className="gg-user-name">{user.fullName}</span><ChevronDown size={16} /></span>}>
      {(close) => (
        <>
          <button className="gg-menu-item" onClick={() => { nav(homePathFor(user)); close(); }}><UserIcon size={16} />Dashboard</button>
          <button className="gg-menu-item" onClick={() => { nav("/settings"); close(); }}><Settings size={16} />Settings</button>
          <button className="gg-menu-item danger" onClick={async () => { await logout(); close(); nav("/"); }}><LogOut size={16} />Log out</button>
        </>
      )}
    </Popover>
  );
};

/** Header from the designer's HTML (classes: site-header, container, header-inner, logo, main-nav, header-actions, btn, btn-outline, btn-green) */
const Navbar = () => {
  const { isAuthenticated, user } = useAuth();
  const [open, setOpen] = useState(false);
  const links = PUBLIC_NAV.filter((l) => !(l.label === "Post a Job" && user?.role === "seeker"));
  return (
    <div className="gg-site">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="logo"><img src="/assets/images/geeggle-logo.webp" alt="Geeggle Logo" /></Link>

          <nav className={cn("main-nav", open && "open")}>
            {links.map((l) => <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? "active" : "")}>{l.label}</NavLink>)}
          </nav>

          {/* <div className="header-actions">
            {isAuthenticated ? (<><NotificationBell /><UserMenu /></>) : (
              <>
                <span className="language">◎ EN⌄</span>
                <Link to="/login" className="btn btn-outline">Log In</Link>
                <Link to="/login?tab=signup" className="btn btn-green">Sign Up Free</Link>
              </>
            )}
            <button className="nav-toggle" aria-label="Menu" onClick={() => setOpen((o) => !o)}>{open ? "✕" : "☰"}</button>
          </div> */}

                    <div className="header-actions">
            {isAuthenticated ? (<><NotificationBell /><UserMenu /></>) : (
              <>
                <span className="language">◎ EN⌄</span>
                <Link to="/" className="btn btn-outline">Log In</Link>
                <Link to="/" className="btn btn-green">Sign Up Free</Link>
              </>
            )}
            <button className="nav-toggle" aria-label="Menu" onClick={() => setOpen((o) => !o)}>{open ? "✕" : "☰"}</button>
          </div>
        </div>
      </header>
    </div>
  );
};
export default Navbar;
