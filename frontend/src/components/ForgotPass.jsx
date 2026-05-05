import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Button,
  Stack,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import colors from "./Colors";
import backgroundImage from "../assest/backgroundimage.png";
import { useNotification } from "./NotificationContext";

const ForgotPass = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();
  const { showNotification } = useNotification();

  // Send OTP
  const sendOtp = async () => {
    try {
      await axios.post("http://localhost:3000/api/users/send-otp", { email });
      showNotification("OTP sent to your email", "success");
      setStep(2);
    } catch (err) {
      showNotification(
        err.response?.data?.message || "Error sending OTP",
        "error"
      );
    }
  };

  // Verify OTP
  const verifyOtp = async () => {
    try {
      await axios.post("http://localhost:3000/api/users/verify-otp", {
        email,
        otp,
      });
      showNotification("OTP Verified", "success");
      setStep(3);
    } catch (err) {
      showNotification(err.response?.data?.message || "Invalid OTP", "error");
    }
  };

  // Reset Password
  const resetPassword = async () => {
    try {
      await axios.post("http://localhost:3000/api/users/reset-password", {
        email,
        newPassword,
      });
      showNotification("Password changed successfully", "success");
      navigate("/login");
    } catch (err) {
      showNotification(
        err.response?.data?.message || "Error resetting password",
        "error"
      );
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        // background: "#f5f5f5",
        // background: "linear-gradient(135deg, #e6f4ea, #c8e6d5)",
      }}
    >
      <Card sx={{ width: 500, boxShadow: 3, borderRadius: "12px" }}>
        <CardContent>
          <Typography variant="h5" textAlign="center" mb={2} fontWeight={600}>
            Forgot Password
          </Typography>

          {/* STEP 1 - EMAIL */}
          {step === 1 && (
            <>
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
              <Button
                fullWidth
                variant="contained"
                onClick={sendOtp}
                sx={{
                  mt: 2,
                  textTransform: "none",
                  background: colors?.primary,
                  "&:hover": {
                    background: colors?.darkBackground,
                  },
                }}
              >
                Send OTP
              </Button>
            </>
          )}

          {/* STEP 2 - OTP */}
          {step === 2 && (
            <>
              <Stack gap={"6px"}>
                <Typography
                  sx={{
                    display: "flex",
                    fontSize: "14px",
                  }}
                >
                  Otp
                </Typography>
                <TextField
                  fullWidth
                  placeholder="Enter Otp"
                  variant="outlined"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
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
              <Button
                fullWidth
                variant="contained"
                onClick={verifyOtp}
                sx={{
                  mt: 2,
                  textTransform: "none",
                  background: colors?.primary,
                  "&:hover": {
                    background: colors?.darkBackground,
                  },
                }}
              >
                Verify OTP
              </Button>
            </>
          )}

          {/* STEP 3 - NEW PASSWORD */}
          {step === 3 && (
            <>
              <Stack gap={"6px"}>
                <Typography
                  sx={{
                    display: "flex",
                    fontSize: "14px",
                  }}
                >
                  New Password
                </Typography>
                <TextField
                  fullWidth
                  type="password"
                  placeholder="Enter password"
                  variant="outlined"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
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
              <Button
                fullWidth
                variant="contained"
                onClick={resetPassword}
                sx={{
                  mt: 2,
                  textTransform: "none",
                  background: colors?.primary,
                  "&:hover": {
                    background: colors?.darkBackground,
                  },
                }}
              >
                Reset Password
              </Button>
            </>
          )}

          {/* BACK TO LOGIN */}
          <Typography
            mt={2}
            fontSize={"14px"}
            textAlign="center"
            sx={{
              cursor: "pointer",
              color: "blue",
              display: "flex",
              "&:hover": { textDecoration: "underline" },
            }}
            onClick={() => navigate("/login")}
          >
            Back to Login
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ForgotPass;
