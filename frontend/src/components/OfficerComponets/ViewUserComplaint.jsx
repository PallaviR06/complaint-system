import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Popover,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import colors from "../Colors";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import api from "../../api/axios";

const ViewUserComplaint = ({
  open,
  handleClose,
  complaintData,
  getAllUserComplaints,
}) => {
  const userData = JSON.parse(localStorage.getItem("user"));
  const formatted = new Date(complaintData?.date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const [anchorEl, setAnchorEl] = useState(null);
  const [reason, setReason] = useState();

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      sx={{
        " .MuiPaper-root": {
          borderRadius: "12px",
        },
      }}
    >
      <Stack margin={"20px 50px"} sx={{ borderRadius: "12px" }}>
        <Typography
          sx={{
            fontSize: "25px",
            fontWeight: 600,
            textTransform: "uppercase",
            textAlign: "center",
            marginBottom: "20px",
            paddingBottom: "20px",
            borderBottom: `1px dashed ${colors?.borderColor}`,
          }}
        >
          REGARDING {complaintData?.main_type}{" "}
        </Typography>
        <Typography fontSize={"12px"} mb={"4px"}>
          Complaint Registered Date : {formatted}
        </Typography>
        <Typography fontSize={"12px"} mb={"4px"}>
          Complaint Type : {complaintData?.sub_type}
        </Typography>
        <Typography fontSize={"12px"} mb={"4px"}>
          Description : {complaintData?.description}
        </Typography>
        {complaintData?.victim_name && (
          <Typography fontSize={"12px"} mb={"4px"}>
            Victim Name : {complaintData?.victim_name}
          </Typography>
        )}
        <Typography fontSize={"12px"} mb={"4px"}>
          Address : {complaintData?.address}
        </Typography>
        {complaintData?.discard_reason && (
          <Typography fontSize={"12px"} mb={"4px"}>
            Discard Reason :{complaintData?.discard_reason}
          </Typography>
        )}
        <Typography fontSize={"12px"} mb={"4px"}>
          City :{" "}
          {userData?.role_id === 2 ? userData?.city : complaintData?.city_name}
        </Typography>
        <Typography
          fontSize={"12px"}
          mb={"20px"}
          pb={"20px"}
          borderBottom={`1px dashed ${colors?.borderColor}`}
        >
          State :{" "}
          {userData?.role_id === 2
            ? userData?.state
            : complaintData?.state_name}
        </Typography>
        {userData?.role_id !== 2 && (
          <Stack direction={"row"} gap={"4px"}>
            <Button
              fullWidth
              variant="contained"
              sx={{
                textTransform: "none",
                width: "fit-content",
                height: "30px",
                bgcolor:
                  complaintData?.status === "Discarded"
                    ? "red"
                    : colors.primary,
                "&:hover": {
                  background:
                    complaintData?.status === "Discarded"
                      ? "#cf1f1f"
                      : colors?.darkBackground,
                },
                gap: "4px",
              }}
              onClick={async () => {
                if (
                  complaintData?.status === "Discarded" ||
                  complaintData?.status === "Solved"
                )
                  return;
                try {
                  await api.put("/complaint/status", {
                    id: complaintData.id,
                    status:
                      complaintData?.status === "Received"
                        ? "Investing"
                        : "Solved",
                    officer_username:
                      complaintData.first_name + " " + complaintData.last_name,
                  });

                  handleClose();
                  getAllUserComplaints();
                } catch (err) {
                  console.log(err);
                }
              }}
            >
              {complaintData?.status !== "Discarded" &&
                complaintData?.status !== "Solved" && <ArrowUpwardIcon />}
              {complaintData?.status}
            </Button>
            {complaintData?.status !== "Discarded" &&
              complaintData?.status !== "Solved" && (
                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    textTransform: "none",
                    width: "fit-content",
                    height: "30px",
                    bgcolor: "red",
                    "&:hover": {
                      background: "#cf1f1f",
                    },
                    gap: "4px",
                  }}
                  onClick={(e) => {
                    setAnchorEl(e.currentTarget);
                  }}
                >
                  <CloseIcon />
                  Discard
                </Button>
              )}
            <Popover
              open={Boolean(anchorEl)}
              anchorEl={anchorEl}
              onClose={() => setAnchorEl(null)}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
            >
              <Box p={2} width={250}>
                <Typography mb={1}>Select Reason</Typography>

                <RadioGroup
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                >
                  <FormControlLabel
                    value="Fake"
                    control={<Radio />}
                    label="Fake"
                  />
                  <FormControlLabel
                    value="Invalid complaint"
                    control={<Radio />}
                    label="Invalid complaint"
                  />
                  <FormControlLabel
                    value="Duplicate complaint"
                    control={<Radio />}
                    label="Duplicate complaint"
                  />
                  <FormControlLabel
                    value="Incomplete details"
                    control={<Radio />}
                    label="Incomplete details"
                  />
                  <FormControlLabel
                    value="Not in department"
                    control={<Radio />}
                    label="Not in department"
                  />
                </RadioGroup>

                <Stack gap={"6px"} marginTop={"12px"}>
                  <Typography
                    sx={{
                      display: "flex",
                      fontSize: "14px",
                    }}
                  >
                    Reason
                  </Typography>
                  <TextField
                    fullWidth
                    placeholder="Enter Reason"
                    variant="outlined"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    multiline
                    rows={3}
                    required
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        fontSize: "12px",
                        "& .MuiInputBase-input": {
                          // padding: "0px 10px",
                        },
                        borderRadius: "4px",
                        padding: "8px",
                        "& fieldset": {
                          borderColor: "#ccc",
                        },
                        "&:hover fieldset": {
                          borderColor: "#1976d2",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#1976d2",
                          borderWidth: "2px",
                        },
                      },
                    }}
                  />
                </Stack>

                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 2,
                    bgcolor: colors?.primary,
                    textTransform: "none",
                    "&:hover": {
                      bgcolor: colors?.darkBackground,
                    },
                  }}
                  disabled={!reason}
                  onClick={async () => {
                    try {
                      await api.put("/complaint/status", {
                        id: complaintData.id,
                        status: "Discarded",
                        discard_reason: reason,
                        officer_username:
                          complaintData.first_name +
                          " " +
                          complaintData.last_name,
                      });

                      handleClose();
                      setAnchorEl();
                      getAllUserComplaints();
                    } catch (err) {
                      console.log(err);
                    }
                  }}
                >
                  Save
                </Button>
              </Box>
            </Popover>
          </Stack>
        )}
      </Stack>
    </Dialog>
  );
};

export default ViewUserComplaint;
