import BottomNavigationBar from "@/components/layout/BottomNavigationBar";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import RootContext from "@/components/layout/RootContext";
import ScamAlert from "@/components/shared/ScamAlert";
import { ReactNode } from "react";

export const fetchCache = "force-no-store";
export const revalidate = 0;

export default function DefaultLayout({ children }: { children: ReactNode }) {
  return (
    <RootContext>
      {/* <ScamAlert /> */}
      <Header />
      <main>{children}</main>
      <Footer />
      <BottomNavigationBar />
    </RootContext>
  );
}
