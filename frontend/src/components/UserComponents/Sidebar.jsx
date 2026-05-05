import { Avatar, Stack, Typography } from "@mui/material";
import React from "react";
import colors from "../Colors";
import ManageAccountsSharpIcon from "@mui/icons-material/ManageAccountsSharp";
import HomeIcon from "@mui/icons-material/Home";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ViewListIcon from "@mui/icons-material/ViewList";
import ContactPageIcon from "@mui/icons-material/ContactPage";
import FeedbackIcon from "@mui/icons-material/Feedback";
import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const userData = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const style = {
    color: colors?.titleColor,
    fontSize: "14px",
    display: "flex",
    gap: "6px",
    alignItems: "center",
    cursor: "pointer",
    height: "32px",
    width: "100%",
    borderRadius: "4px",
    px: "8px",
    boxSizing: "border-box",
    "&:hover": {
      background: colors?.textHover,
    },
  };
  return (
    <Stack
      width={"300px"}
      minWidth={"300px"}
      flexShrink={0}
      borderRight={`1px solid ${colors?.borderColor}`}
      p={"12px"}
      gap={"6px"}
    >
      <Stack alignItems={"center"}>
        <Avatar
          sx={{
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          {userData?.first_name?.charAt(0)?.toUpperCase() || ""}
          {userData?.last_name?.charAt(0)?.toUpperCase() || ""}
        </Avatar>
        <Typography fontWeight={600}>
          {userData?.first_name || ""} {userData?.last_name || ""}
        </Typography>
      </Stack>
      <Stack
        width={"100%"}
        boxSizing="border-box"
        alignItems={"flex-start"}
        py={"8px"}
        gap={"6px"}
        px={"12px"}
      >
        <Typography
          sx={{
            ...style,
            background:
              pathname === "/" ? colors?.selectBackground : "transparent",
          }}
          onClick={() => {
            navigate("/");
          }}
        >
          <HomeIcon />
          Dashboard
        </Typography>
        <Typography
          sx={{
            ...style,
            background: pathname?.includes("/profile-settings")
              ? colors?.selectBackground
              : "transparent",
          }}
          onClick={() => {
            navigate("/profile-settings");
          }}
        >
          <ManageAccountsSharpIcon />
          Profile Settings
        </Typography>
        {userData?.role_id === 3 ? (
          <Typography
            sx={{
              ...style,
              background: pathname?.includes("/create-officer")
                ? colors?.selectBackground
                : "transparent",
            }}
            onClick={() => {
              navigate("/create-officer");
            }}
          >
            <AddCircleIcon />
            Create Officers
          </Typography>
        ) : (
          userData?.role_id === 2 && (
            <Typography
              sx={{
                ...style,
                background: pathname?.includes("/all-complaints")
                  ? colors?.selectBackground
                  : "transparent",
              }}
              onClick={() => {
                navigate("/all-complaints");
              }}
            >
              <VisibilityIcon />
              My Complaints
            </Typography>
          )
        )}
        {userData?.role_id === 3 && (
          <Typography
            sx={{
              ...style,
              background: pathname?.includes("/manage-users")
                ? colors?.selectBackground
                : "transparent",
            }}
            onClick={() => {
              navigate("/manage-users");
            }}
          >
            <ViewListIcon />
            Manage Users
          </Typography>
        )}
        <Typography
          sx={{
            ...style,
            background: pathname?.includes("/contact")
              ? colors?.selectBackground
              : "transparent",
          }}
          onClick={() => {
            navigate("/contact");
          }}
        >
          <ContactPageIcon />
          Contact Us
        </Typography>
        {userData?.role_id === 2 && (
          <Typography
            sx={{
              ...style,
              background: pathname?.includes("/feedback")
                ? colors?.selectBackground
                : "transparent",
            }}
            onClick={() => {
              navigate("/feedback");
            }}
          >
            <FeedbackIcon />
            Feedback
          </Typography>
        )}
      </Stack>
    </Stack>
  );
};

export default Sidebar;
