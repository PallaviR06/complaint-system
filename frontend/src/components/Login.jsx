import {
  Box,
  Button,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import api from "../api/axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNotification } from "./NotificationContext";
import colors from "./Colors";
import backgroundImage from "../assest/backgroundimage.png";

const Login = () => {
  const { showNotification } = useNotification();
  const [formData, setFormData] = useState({
    email_id: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const navigate = useNavigate();

  const validate = () => {
    let newErrors = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email_id)) {
      newErrors.email_id = "Invalid email format";
    }

    // Password validation
    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isValid = validate();

    if (!isValid) {
      return;
    }

    try {
      const res = await api.post("/api/users/login", { ...formData });

      const stored = res?.data?.data;
      const safeUser = stored
        ? (() => {
            const { password: _pw, ...rest } = stored;
            return rest;
          })()
        : null;
      if (safeUser) {
        localStorage.setItem("user", JSON.stringify(safeUser));
      }
      navigate("/");
      showNotification("Login successful", "success");
    } catch (err) {
      showNotification(
        err.response?.data?.error || "Something went wrong",
        "error"
      );
    }
  };
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        // bgcolor: "#f5f5f5",
        // background: "linear-gradient(135deg, #e6f4ea, #c8e6d5)",
      }}
    >
      <Paper elevation={3} sx={{ p: 4, width: 500, borderRadius: "12px" }}>
        <Typography variant="h5" align="center" gutterBottom fontWeight={600}>
          Sign in or Sign up
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Grid container spacing={2}>
            <Grid
              item
              xs={12}
              sx={{
                width: "100%",
              }}
            >
              <Stack gap={"6px"}>
                <Typography
                  sx={{
                    display: "flex",
                    fontSize: "14px",
                  }}
                >
                  Email
                </Typography>
                <TextField
                  fullWidth
                  placeholder="Enter Email"
                  variant="outlined"
                  name="email_id"
                  value={formData.email_id}
                  onChange={handleChange}
                  error={!!errors.email_id}
                  helperText={errors.email_id}
                  required
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      height: "40px",
                      fontSize: "12px",
                      "& .MuiInputBase-input": {
                        padding: "0px 10px",
                      },
                      borderRadius: "4px",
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
              {/* <TextField
                fullWidth
                label="Email"
                name="email_id"
                value={formData.email_id}
                onChange={handleChange}
                error={!!errors.email_id}
                helperText={errors.email_id}
                required
              /> */}
            </Grid>

            <Grid item xs={12} sx={{ width: "100%" }}>
              <Stack gap={"6px"}>
                <Typography
                  sx={{
                    display: "flex",
                    fontSize: "14px",
                  }}
                >
                  Password
                </Typography>
                <TextField
                  fullWidth
                  placeholder="Enter last name"
                  variant="outlined"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  error={!!errors.password}
                  helperText={errors.password}
                  required
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      height: "40px",
                      fontSize: "12px",
                      "& .MuiInputBase-input": {
                        padding: "0px 10px",
                      },
                      borderRadius: "4px",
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
              {/* <TextField
                fullWidth
                type="password"
                label="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
                required
              /> */}
            </Grid>
            <Grid item xs={12} sx={{ width: "100%" }}>
              <Typography
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  fontSize: "12px",
                  color: "blue",
                  cursor: "pointer",
                  "&:hover": {
                    textDecoration: "underline",
                  },
                }}
                onClick={() => navigate("/forgot-password")}
              >
                Forgot Password
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Button
                fullWidth
                variant="contained"
                type="submit"
                sx={{
                  textTransform: "none",
                  background: colors?.primary,
                  "&:hover": {
                    background: colors?.darkBackground,
                  },
                }}
              >
                Log In
              </Button>
            </Grid>
            <Grid item xs={12}>
              <Typography
                fullWidth
                variant="contained"
                type="submit"
                sx={{
                  textTransform: "none",
                }}
              >
                Don’t have an account?{" "}
                <span
                  style={{
                    textDecoration: "underline",
                    color: "blue",
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    navigate("/signup");
                  }}
                >
                  Sign up now
                </span>
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
};

export default Login;
