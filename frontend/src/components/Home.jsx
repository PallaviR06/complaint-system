import React from "react";
import Header from "./UserComponents/Header";
import { Stack } from "@mui/material";
import Sidebar from "./UserComponents/Sidebar";
import ProfileSettings from "./UserComponents/ProfileSettings";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import backgroundImage from "../assest/backgroundimage.png";

const Home = () => {
  const { toggleDrawer } = useSelector((state) => state?.complaint);
  return (
    <Stack width={"100%"} height={"100svh"} sx={{ overflow: "hidden" }}>
      <Header />
      <Stack height={"calc(100% - 48px)"} direction={"row"}>
        {toggleDrawer && <Sidebar />}
        <Stack
          width={toggleDrawer ? "calc(100% - 300px)" : "100%"}
          flexShrink={1}
          sx={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <Outlet />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Home;
