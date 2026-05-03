import { Grid, Stack, Typography } from "@mui/material";
import api from "../../api/axios";
import React, { useEffect, useState } from "react";
import colors from "../Colors";

const ViewComplaints = () => {
  const [getAllComplaints, setGetAllComplaints] = useState([]);
  const getAllUserComplaints = async () => {
    try {
      const res = await api.get("/complaint/all-complaints");
      setGetAllComplaints(res?.data?.data || []);
    } catch (_) {
      setGetAllComplaints([]);
    }
  };

  useEffect(() => {
    getAllUserComplaints();
  }, []);
  return (
    <Stack p={"20px"}>
      <Grid container spacing={2}>
        {getAllComplaints?.map((item, index) => (
          <Grid item xs={12} sm={6} md={6} lg={6} key={index}>
            <Stack
              alignItems="center"
              textAlign="center"
              p={2}
              borderRadius="12px"
              boxShadow="0 2px 8px rgba(0,0,0,0.1)"
              sx={{ cursor: "pointer", transition: "0.3s" }}
            >
              <Stack
                direction={"row"}
                width={"100%"}
                color={colors?.titleColor}
                fontWeight={600}
                justifyContent={"space-between"}
              >
                Main Type:{" "}
                <Typography color={colors?.titleColor}>
                  {item?.main_type}
                </Typography>
              </Stack>
              <Stack
                direction={"row"}
                width={"100%"}
                color={colors?.titleColor}
                fontWeight={600}
                justifyContent={"space-between"}
              >
                Sub Type:{" "}
                <Typography color={colors?.titleColor}>
                  {item?.sub_type}
                </Typography>
              </Stack>
              <Stack
                direction={"row"}
                width={"100%"}
                color={colors?.titleColor}
                fontWeight={600}
                justifyContent={"space-between"}
              >
                Description
                <Typography color={colors?.titleColor}>
                  {item?.description}
                </Typography>
              </Stack>
              <Stack
                direction={"row"}
                width={"100%"}
                color={colors?.titleColor}
                fontWeight={600}
                justifyContent={"space-between"}
              >
                Status
                <Typography
                  sx={{
                    color:
                      item?.status === "pending"
                        ? "orange"
                        : item?.status === "rejected"
                        ? "red"
                        : item?.status === "approved"
                        ? "green"
                        : colors?.titleColor,
                    textTransform: "capitalize",
                    fontWeight: 600,
                  }}
                >
                  {item?.status}
                </Typography>
              </Stack>
            </Stack>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
};

export default ViewComplaints;
