import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import launchingSoon from "@/assets/launching-soon.png";

const Layout = () => {
  return (
    <div className="min-h-screen w-full bg-black">
      <img
        src={launchingSoon}
        alt="Launching Soon"
        className="w-full h-auto block"
      />
      <div className="hidden">
        <Header />
        <Outlet />
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
