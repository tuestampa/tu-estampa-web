import { Outlet, ScrollRestoration } from "react-router-dom";
import TopNavigationBar from "./top-navigation-bar";
import TopSearchBar from "./top-search-bar";
import FooterMenu from "./footer-menu";

const AppLayout = () => {
  return (
    <div className="inter-400 antialiased">
      <div className="container">
        <TopSearchBar />

        <TopNavigationBar />
      </div>

      <Outlet />

      <div className="container">
        <FooterMenu />
      </div>

      <ScrollRestoration />
    </div>
  );
};

export default AppLayout;
