import { Outlet } from "react-router-dom";
import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer/Footer";

const WebsiteLayout = () => (<div className="site-shell"><Navbar /><main className="site-shell__main"><Outlet /></main><Footer /></div>);
export default WebsiteLayout;
