import { Outlet } from "react-router-dom";
import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer/Footer";

const WebsiteLayout = () => (<div className="flex min-h-screen flex-col"><Navbar /><main className="flex-1"><Outlet /></main><Footer /></div>);
export default WebsiteLayout;
