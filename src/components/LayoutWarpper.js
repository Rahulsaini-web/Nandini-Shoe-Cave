"use client";
import { usePathname } from "next/navigation";
import Header from "../components/header";
import Footer from "../components/footer";

function LayoutWrapper({ children }) {
  const pathname = usePathname();

  const hideLayout =
    pathname === "/profile" || pathname === "/signup";

  return (
    <>
      {!hideLayout && <Header />}
      {children}
      {!hideLayout && <Footer />}
    </>
  );
}
export default LayoutWrapper;