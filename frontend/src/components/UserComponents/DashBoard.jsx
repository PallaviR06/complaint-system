import { Button, Divider, Grid, Stack, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import colors from "../Colors";
import axios from "axios";
import {
  setCities,
  setComplaintType,
  setState,
} from "../../Redux/Slice/ComplaintSlice";
import { useDispatch, useSelector } from "react-redux";
import FeedbackList from "../AdminComponents/FeedbackList";
import ViewUserComplaint from "../OfficerComponets/ViewUserComplaint";
import water from "../../assest/Water.png";
import electricity from "../../assest/Electricity.png";
import environment from "../../assest/Environment.png";
import publicSafety from "../../assest/public safety.png";
import roads from "../../assest/roads.png";
import sanitation from "../../assest/Sanitation.png";
import LoginLogs from "../AdminComponents/LoginLogs";
import ComplaintStatusLog from "../AdminComponents/ComplaintStatusLog";

const DashBoard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userData = JSON.parse(localStorage.getItem("user"));
  const [totalComplaint, setTotalComplaint] = useState();
  const [pendingComplaint, setPendingComplaint] = useState();
  const [resolveComplaint, setResolveComplaint] = useState();
  const [rejectedComplaint, setRejectedComplaint] = useState();
  const { cities, states } = useSelector((state) => state?.complaint);
  const [open, setOpen] = useState(false);
  const [viewData, setViewData] = useState();

  console.log("totalComplaint", totalComplaint);
  const complaintData = [
    {
      id: 1,
      title: "Water",
      color: "#5bb7d9",
      // img: "https://tse2.mm.bing.net/th/id/OIP.t9u-jSikMIyXhdRG6E1GbwHaEo?pid=Api&P=0&h=180",
      img: water,
      desc: "Report issues related to water supply, leakage and water quality.",
      icon: () => {
        <img
          src="data:image/svg+xml;utf8,
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'>
            <path fill='%235bb7d9' d='M32 4C32 4 16 28 16 40a16 16 0 0032 0C48 28 32 4 32 4z'/>
            </svg>"
        />;
      },
    },
    {
      id: 2,
      title: "Electricity",
      color: "#f5b942",
      // img: "https://tse2.mm.bing.net/th/id/OIP.k7Z-iQ4uIi7mfDAj1U8Y3QHaE7?pid=Api&P=0&h=180",
      img: electricity,
      desc: "Report power outages, faulty wiring and street light issues.",
      icon: () => {
        <img
          src="data:image/svg+xml;utf8,
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'>
            <polygon fill='%23f5b942' points='28,2 10,36 30,36 24,62 54,24 34,24'/>
            </svg>"
        />;
      },
    },
    {
      id: 3,
      title: "Road",
      color: "#6c63ff",
      // img: "https://tse1.mm.bing.net/th/id/OIP.NzCHQKDAGvKo3alXhZBfCwHaEK?pid=Api&P=0&h=180",
      img: roads,
      desc: "Report potholes, damaged roads and maintenance issues.",
      icon: () => {
        <img
          src="data:image/svg+xml;utf8,
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'>
            <rect width='64' height='64' fill='%236c63ff'/>
            <line x1='32' y1='0' x2='32' y2='64' stroke='white' stroke-width='4' stroke-dasharray='6,6'/>
            </svg>"
        />;
      },
    },
    {
      id: 4,
      title: "Sanitation",
      color: "#e57373",
      // img: "https://cdn-icons-png.flaticon.com/512/2921/2921822.png",
      img: sanitation,
      desc: "Report garbage, sewage leaks and cleanliness issues.",
      icon: () => {
        <img
          src="data:image/svg+xml;utf8,
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'>
            <circle cx='32' cy='32' r='20' fill='%23e57373'/>
            <rect x='20' y='20' width='24' height='24' fill='white'/>
            </svg>"
        />;
      },
    },
    {
      id: 5,
      title: "Public Safety",
      color: "#ef5350",
      // img: "https://tse4.mm.bing.net/th/id/OIP.Zx0aNxJw2fsEX-lxQqgiywHaER?pid=Api&P=0&h=180",
      img: publicSafety,
      desc: "Report crimes, emergencies and safety concerns.",
      icon: () => {
        <img
          src="data:image/svg+xml;utf8,
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'>
            <path fill='%23ef5350' d='M32 4l24 8v16c0 16-12 28-24 32C20 56 8 44 8 28V12z'/>
            </svg>"
        />;
      },
    },
    {
      id: 6,
      title: "Environment",
      color: "#66bb6a",
      // img: "https://tse4.mm.bing.net/th/id/OIP.Gedsinb9f145CBFP9J9swQHaHa?pid=Api&P=0&h=180",
      img: environment,
      desc: "Report pollution, illegal dumping and environmental hazards.",
      icon: () => {
        <img
          src="data:image/svg+xml;utf8,
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'>
            <path fill='%2366bb6a' d='M32 4C16 12 12 28 32 60c20-32 16-48 0-56z'/>
            </svg>"
        />;
      },
    },
  ];

  const getAllUserComplaints = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/complaint/all-complaints",
        {
          headers: {
            Authorization: `Bearer ${userData?.access_token}`,
          },
        }
      );

      if (userData?.role_id === 1) {
        const users = await axios.get(
          "http://localhost:3000/api/users/all-users"
        );
        let citiess = [];
        let statee = [];
        console.log("cities", cities);
        if (!cities?.length) {
          citiess = await axios.get("http://localhost:3000/complaint/cities");
          dispatch(setCities(citiess?.data?.data));
        }
        if (!states?.length) {
          statee = await axios.get("http://localhost:3000/complaint/state");
          dispatch(setState(statee?.data?.data));
        }

        const complaintsWithUser = res?.data?.data?.map((complaint) => {
          const user = users?.data?.data.find(
            (u) => u.user_id === complaint.user_id
          );
          const cityList = citiess?.length ? citiess : cities;
          const stateList = statee?.length ? statee : states;

          const city = cityList?.find(
            (c) => Number(c?.city_id) === Number(complaint?.city_id)
          );

          const state = stateList?.find(
            (s) => Number(s?.state_id) === Number(complaint?.state_id)
          );

          return {
            ...complaint,
            first_name: user?.first_name,
            last_name: user?.last_name,
            city_name: city?.city_name,
            state_name: state?.state_name,
          };
        });

        setTotalComplaint(complaintsWithUser);
        return;
      } else {
        setTotalComplaint(res?.data?.data);
      }
      const pending = res?.data?.data?.filter((i) => i?.status === "pending");
      setPendingComplaint(pending);
      const resolve = res?.data?.data?.filter((i) => i?.status === "Solved");
      setResolveComplaint(resolve);
      const rejected = res?.data?.data?.filter(
        (i) => i?.status === "Discarded"
      );
      setRejectedComplaint(rejected);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  useEffect(() => {
    if (userData?.role_id === 3 || userData?.role_id === 1) {
      getAllUserComplaints();
    }
  }, []);

  return (
    <Stack p={"20px"} overflow={"auto"}>
      {userData?.role_id === 3 ? (
        <Stack>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={4} lg={4}>
              <Stack
                alignItems="center"
                textAlign="center"
                p={2}
                borderRadius="12px"
                bgcolor={"#FFFFFF"}
                boxShadow="0 2px 8px rgba(0,0,0,0.1)"
                sx={{ cursor: "pointer", transition: "0.3s" }}
              >
                <Typography fontWeight={600} color={colors.titleColor} mt={1}>
                  Total Complaint
                </Typography>

                <Typography
                  fontSize="24px"
                  mt={0.5}
                  minHeight={"36px"}
                  fontWeight={600}
                >
                  {totalComplaint?.length || 0}
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={4}>
              <Stack
                alignItems="center"
                textAlign="center"
                p={2}
                bgcolor={"#FFFFFF"}
                borderRadius="12px"
                boxShadow="0 2px 8px rgba(0,0,0,0.1)"
                sx={{ cursor: "pointer", transition: "0.3s" }}
              >
                <Typography fontWeight={600} color={colors.titleColor} mt={1}>
                  Pending Complaint
                </Typography>

                <Typography
                  fontSize="24px"
                  mt={0.5}
                  minHeight={"36px"}
                  fontWeight={600}
                >
                  {pendingComplaint?.length || 0}
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={4}>
              <Stack
                alignItems="center"
                textAlign="center"
                p={2}
                bgcolor={"#FFFFFF"}
                borderRadius="12px"
                boxShadow="0 2px 8px rgba(0,0,0,0.1)"
                sx={{ cursor: "pointer", transition: "0.3s" }}
              >
                <Typography fontWeight={600} color={colors.titleColor} mt={1}>
                  Resolved Complaint
                </Typography>

                <Typography
                  fontSize="24px"
                  mt={0.5}
                  minHeight={"36px"}
                  fontWeight={600}
                >
                  {resolveComplaint?.length || 0}
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6} md={4} lg={4}>
              <Stack
                alignItems="center"
                textAlign="center"
                p={2}
                bgcolor={"#FFFFFF"}
                borderRadius="12px"
                boxShadow="0 2px 8px rgba(0,0,0,0.1)"
                sx={{ cursor: "pointer", transition: "0.3s" }}
              >
                <Typography fontWeight={600} color={colors.titleColor} mt={1}>
                  Rejected Complaint
                </Typography>

                <Typography
                  fontSize="24px"
                  mt={0.5}
                  minHeight={"36px"}
                  fontWeight={600}
                >
                  {rejectedComplaint?.length || 0}
                </Typography>
              </Stack>
            </Grid>
          </Grid>
          <FeedbackList />
          <LoginLogs />
          <ComplaintStatusLog />
        </Stack>
      ) : userData?.role_id === 2 ? (
        <Grid container spacing={2}>
          {complaintData.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} lg={4} key={index}>
              <Stack
                alignItems="center"
                textAlign="center"
                p={2}
                bgcolor={"#FFFFFF"}
                borderRadius="12px"
                boxShadow="0 2px 8px rgba(0,0,0,0.1)"
                sx={{ cursor: "pointer", transition: "0.3s" }}
                onClick={() => {
                  dispatch(setComplaintType(item?.id));
                  navigate("/complaints");
                }}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  style={{
                    height: "100px",
                    width: "100px",
                    objectFit: "contain",
                  }}
                />
                {item.icon}
                <Typography fontWeight={600} color={item.color} mt={1}>
                  {item.title}
                </Typography>

                <Typography fontSize="12px" mt={0.5} minHeight={"36px"}>
                  {item.desc}
                </Typography>
              </Stack>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Grid container spacing={2}>
          {totalComplaint?.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} lg={4} key={index}>
              <Stack
                p={"16px"}
                borderRadius="12px"
                boxShadow="0 2px 8px rgba(0,0,0,0.1)"
                border={`1px solid ${colors?.borderColor}`}
                gap={"6px"}
                bgcolor={"#FFFFFF"}
                sx={{
                  cursor: "pointer",
                  transition: "0.3s",
                  alignItems: "flex-start",
                }}
              >
                <Stack
                  direction={"row"}
                  width={"100%"}
                  justifyContent={"space-between"}
                  borderBottom={`1px dashed ${colors?.borderColor}`}
                  alignItems={"center"}
                  minHeight={"30px"}
                >
                  <Typography fontWeight={600} fontSize="14px" display={"flex"}>
                    {item.first_name} {item?.last_name || ""}
                  </Typography>
                  <Typography
                    color={item.color}
                    fontSize="12px"
                    display={"flex"}
                    alignItems={"center"}
                  >
                    {item.status}
                  </Typography>
                </Stack>
                <Stack gap={"6px"} width={"100%"}>
                  <Typography
                    width={"100%"}
                    color={item.color}
                    fontSize="12px"
                    display={"flex"}
                    alignItems={"center"}
                  >
                    Type: {item.main_type}
                  </Typography>

                  <Typography
                    display={"flex"}
                    alignItems={"center"}
                    width={"100%"}
                    fontSize="12px"
                  >
                    Sub Type: {item.sub_type}
                  </Typography>
                  <Divider
                    sx={{
                      borderStyle: "dashed",
                    }}
                  />
                </Stack>
                <Stack>
                  <Typography
                    display={"flex"}
                    alignItems={"center"}
                    width={"100%"}
                    fontSize="12px"
                    mb={"6px"}
                  >
                    {item?.state_name}, {item?.city_name}
                  </Typography>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{
                      textTransform: "none",
                      width: "fit-content",
                      height: "30px",
                      mr: "30px",
                      bgcolor: colors.primary,
                      "&:hover": {
                        background: colors?.darkBackground,
                      },
                    }}
                    onClick={async () => {
                      setOpen(true);
                      setViewData(item);
                      if (item?.status === "Complaint logged") {
                        try {
                          await axios.put(
                            "http://localhost:3000/complaint/status",
                            {
                              id: item.id,
                              status: "Received",
                              officer_username:
                                item.first_name + " " + item.last_name,
                            }
                          );

                          setOpen(true);
                          setViewData({ ...item, status: "Received" });
                          getAllUserComplaints();
                        } catch (err) {
                          console.log(err);
                        }
                      }
                    }}
                  >
                    View/Update
                  </Button>
                </Stack>
              </Stack>
            </Grid>
          ))}
        </Grid>
      )}
      <ViewUserComplaint
        open={open}
        handleClose={() => setOpen(false)}
        complaintData={viewData}
        getAllUserComplaints={getAllUserComplaints}
      />
    </Stack>
  );
};

export default DashBoard;
