import React from "react";
import { IconButton, Stack, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import colors from "../Colors";
import { reset, setToggleDrawer } from "../../Redux/Slice/ComplaintSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import api from "../../api/axios";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toggleDrawer } = useSelector((state) => state?.complaint);
  return (
    <Stack
      backgroundColor={colors?.primary}
      maxWidth={"100%"}
      direction={"row"}
      justifyContent={"space-between"}
      alignItems={"center"}
      height={"48px"}
      px={"8px"}
    >
      <Stack
        direction={"row"}
        alignItems={"center"}
        height={"100%"}
        gap={"6px"}
      >
        <IconButton
          sx={{
            height: "32px !important",
            width: "32px !important",
            p: 0,
            borderRadius: "4px",
            "& .menu-icon": {
              color: colors?.whiteColor,
            },
            "&:hover": {
              background: colors?.whiteColor,
              "& .menu-icon": {
                color: colors?.titleColor,
              },
            },
          }}
          onClick={() => {
            dispatch(setToggleDrawer(!toggleDrawer));
          }}
        >
          <MenuIcon className="menu-icon" />
        </IconButton>
        <Typography color={colors?.whiteColor}>
          Civic Registration Portal
        </Typography>
      </Stack>
      <IconButton
        sx={{
          width: "fit-content",
          px: "8px",
          borderRadius: "4px",
          background: colors?.secondary,
          height: "32px",
          fontSize: "14px",
          color: colors?.whiteColor,
          "&:hover": {
            background: colors?.hoverBackground,
          },
        }}
        onClick={async () => {
          try {
            const userData = JSON.parse(localStorage.getItem("user"));

            await api.post("/api/users/logout", {
              user_id: userData?.user_id,
            });
          } catch (err) {
            console.log("Logout log error", err);
          } finally {
            localStorage.removeItem("user");
            dispatch(reset());
            navigate("/login");
          }
        }}
      >
        Logout
      </IconButton>
    </Stack>
  );
};

export default Header;
