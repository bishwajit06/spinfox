'use client';

import SidePanelHeader from "../SidePanelHeader";
import TopBarHeader from "../TopBarHeader";
import ModernHeader from "../ModernHeader";
import ModernSideBar from "../ModernSideBar";
import Footer from "../Footer";
import { useUser } from "@/contexts/UserContext";
import { useState, useEffect } from "react";
import AdminSidePanel from "../AdminSidePanel";
import { usePathname } from "next/navigation";
import GameNavigation from "../GameNavigation";
import AdminTopBarHeader from "../AdminTopBarHeader";
import BetSlipModal from "../ui/BetSlip";
export default function MainLayout({ children }: { children: React.ReactNode }) {

    const { user } = useUser();
    const pathname = usePathname();

    const [isAdmin, setIsAdmin] = useState(false)
    const [activeCategory, setActiveCategory] = useState<string>('lobby')

    useEffect(() => {
        if (user && user?.role != "user") setIsAdmin(true)
        else setIsAdmin(false)
    }, [user]);

    useEffect(() => {
        if (!pathname) return;
        if (pathname.startsWith('/features')) setActiveCategory('Feature')
        else if (pathname.startsWith('/origin')) setActiveCategory('Origin')
        else if (pathname.startsWith('/slots')) setActiveCategory('Slot')
        else if (pathname.startsWith('/tables')) setActiveCategory('Tables')
        else if (pathname.startsWith('/news')) setActiveCategory('New')
        else setActiveCategory('lobby')
    }, [pathname]);

    return (
        <div className="flex flex-col min-h-screen h-full bg-gradient-to-br from-light-bg via-light-bg to-light-bg-secondary dark:from-[#0a0615] dark:via-[#0f0a1f] dark:to-[#1a0f2e] transition-colors duration-300">
            {/* Modern Header (replaces TopBarHeader) */}
            {pathname.includes("admin") ? <AdminTopBarHeader /> : <ModernHeader />}

            {/* Modern Sidebar Navigation */}
            {isAdmin && pathname.includes("admin") ? <AdminSidePanel /> : <ModernSideBar />}

            {/* Main Content - With left margin for sidebar */}
            <main className="flex-1 pt-24 pb-24 lg:pb-8 lg:pl-[280px] transition-all duration-300 ease-in-out">
                {children}
            </main>

            {/* Footer (optional, but helps stretch full height if used) */}
            {/* <Footer /> */}

            {/* BetSlip Modal */}
            <BetSlipModal />
        </div>
    );

}