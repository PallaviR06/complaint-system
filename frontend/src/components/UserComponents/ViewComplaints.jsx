import { Button, Divider, Grid, Stack, Typography } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import colors from "../Colors";
import ViewUserComplaint from "../OfficerComponets/ViewUserComplaint";

const ViewComplaints = () => {
  const userData = JSON.parse(localStorage.getItem("user"));
  const [getAllComplaints, setGetAllComplaints] = useState([]);
  const [open, setOpen] = useState(null);
  const [viewData, setViewData] = useState();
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
      const allComplaints = res?.data?.data?.filter(
        (i) => i?.user_id === userData?.user_id
      );
      setGetAllComplaints(allComplaints);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  useEffect(() => {
    getAllUserComplaints();
  }, []);

  console.log("getAllComplaints", getAllComplaints);
  return (
    <Stack p={"20px"}>
      <Grid container spacing={2}>
        {getAllComplaints?.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} lg={4} key={index}>
            <Stack
              p={"16px"}
              borderRadius="12px"
              boxShadow="0 2px 8px rgba(0,0,0,0.1)"
              border={`1px solid ${colors?.borderColor}`}
              bgcolor={"#FFFFFF"}
              gap={"6px"}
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
                pb={"6px"}
              >
                <Typography fontWeight={600} fontSize="14px" display={"flex"}>
                  {item?.first_name} {item?.last_name || ""}
                </Typography>
                <Typography
                  color={item.color}
                  fontSize="12px"
                  display={"flex"}
                  alignItems={"center"}
                >
                  {item?.status}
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
                  Type: {item?.main_type}
                </Typography>

                <Typography
                  display={"flex"}
                  alignItems={"center"}
                  width={"100%"}
                  fontSize="12px"
                >
                  Sub Type: {item?.sub_type}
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
                  {userData?.state}, {userData?.city}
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
                  View
                </Button>
              </Stack>
            </Stack>
          </Grid>
        ))}
      </Grid>
      <ViewUserComplaint
        open={open}
        handleClose={() => setOpen(false)}
        complaintData={viewData}
        getAllUserComplaints={getAllUserComplaints}
      />
    </Stack>
  );
};

export default ViewComplaints;
