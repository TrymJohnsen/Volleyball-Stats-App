import { ReactNode } from "react";
import TopNav from "./TopNav";
import BottomNav from "./BottomNav";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-background">
    <TopNav />
    <main className="pb-20 md:pb-0">{children}</main>
    <BottomNav />
  </div>
);

export default Layout;
