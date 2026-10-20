import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Stack,
  TableContainer,
} from "@mui/material";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../api/axios";

const LoginLogs = () => {
  const [logs, setLogs] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  const getLogs = async () => {
    const res = await api.get("/api/users/get-login-log");
    setLogs(res.data.data);
  };

  useEffect(() => {
    getLogs();
  }, []);

  return (
    <Box
      p={location?.pathname?.includes("/loginLogs") ? 3 : 0}
      marginTop={location?.pathname?.includes("/loginLogs") ? "0px" : "30px"}
    >
      <Stack direction={"row"} justifyContent={"space-between"}>
        <Typography
          variant="h5"
          mb={2}
          display={"flex"}
          fontWeight={600}
          fontSize={"16px"}
        >
          Officer Login Logs
        </Typography>
        <Typography
          sx={{
            color: "#FFFFFF",
            cursor: "pointer",
            "&:hover": {
              color: "blue",
              textDecoration: "underline",
            },
            display: location?.pathname?.includes("/loginLogs")
              ? "none"
              : "flex",
          }}
          onClick={() => {
            navigate("/loginLogs");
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
                <TableCell>User Name</TableCell>
                <TableCell>Action</TableCell>
                <TableCell>Time</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {(location?.pathname?.includes("/loginLogs")
                ? logs
                : logs?.slice(0, 5)
              )?.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>{log.id}</TableCell>
                  <TableCell>{log.username}</TableCell>
                  <TableCell>{log.appearance}</TableCell>
                  <TableCell>{new Date(log.time).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default LoginLogs;
