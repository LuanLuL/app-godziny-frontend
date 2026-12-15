import React, { useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import ScrollToTop from "../../sysComponents/scrollToTop/ScrollToTop";
import { AppHeader } from "../appHeader/AppHeader";
import Styles from "./AppLayoutStyles";
import { AppRouterSwitch } from "../../../app/AppRouterSwitch";
import AppSideBar from "../appSideBar/AppSideBar";
import { useAppContext } from "../../../app/context/AppContext";
import { LoginPage } from "../../sysPages/login/LoginPage";

export const AppLayout = React.memo(() => {
  const { isMobile, user } = useAppContext();
  const [openSideAppBar, setOpenSideAppBar] = useState<boolean>(false);

  return (
    <Router>
      <ScrollToTop />
      {!user ? (
        <Styles.AppScreen>
          <AppHeader open={openSideAppBar} setOpen={setOpenSideAppBar} />
          <Styles.AppBody sx={{ flexDirection: !isMobile ? "row" : "column" }}>
            <Styles.AppContainerRouterSwitch id={"routerSwitch"}>
              <AppRouterSwitch />
            </Styles.AppContainerRouterSwitch>
          </Styles.AppBody>
          <AppSideBar open={openSideAppBar} setOpen={setOpenSideAppBar} />
        </Styles.AppScreen>
      ) : (
        <LoginPage />
      )}
    </Router>
  );
});
