import React, { useEffect, useState } from "react";
import {
  Box,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  Paper,
  Stack,
  TableContainer,
} from "@mui/material";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../api/axios";

const ComplaintStatusLog = () => {
  const [logs, setLogs] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  const fetchLogs = async () => {
    const res = await api.get(`/complaint/complaint-status-log`);
    setLogs(res.data.data);
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <Box
      p={location?.pathname?.includes("/complaint-status-log") ? 3 : 0}
      marginTop={
        location?.pathname?.includes("/complaint-status-log") ? "0px" : "30px"
      }
    >
      <Stack direction={"row"} justifyContent={"space-between"}>
        <Typography
          variant="h5"
          mb={2}
          display={"flex"}
          fontWeight={600}
          fontSize={"16px"}
        >
          Officer Status History
        </Typography>
        <Typography
          sx={{
            color: "#FFFFFF",
            cursor: "pointer",
            "&:hover": {
              color: "blue",
              textDecoration: "underline",
            },
            display: location?.pathname?.includes("/complaint-status-log")
              ? "none"
              : "flex",
          }}
          onClick={() => {
            navigate("/complaint-status-log");
          }}
        >
          View all
        </Typography>
      </Stack>

      <Paper sx={{ borderRadius: "12px", overflow: "hidden" }}>
        <TableContainer
          sx={{
            maxHeight: 600,
            overflowY: "auto",
          }}
        >
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Officer User</TableCell>
                <TableCell>Updated Time</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {(location?.pathname?.includes("/complaint-status-log")
                ? logs
                : logs?.slice(0, 5)
              )?.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>{log.id}</TableCell>
                  <TableCell>{log.complaint_status}</TableCell>
                  <TableCell>{log.officer_username}</TableCell>
                  <TableCell>
                    {new Date(log.update_time).toLocaleString("en-IN")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default ComplaintStatusLog;
