import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import colors from "./Colors";
import axios from "axios";
import { useNotification } from "./NotificationContext";

const Changepassword = ({ open, handleClose }) => {
  const userData = JSON.parse(localStorage.getItem("user"));
  const { showNotification } = useNotification();
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!formData.oldPassword) {
      newErrors.oldPassword = "Old password is required";
    }

    if (!formData.newPassword) {
      newErrors.newPassword = "New password is required";
    }

    if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    try {
      const res = await axios.patch(
        "http://localhost:3000/api/users/change-password",
        {
          oldPassword: formData.oldPassword,
          newPassword: formData.newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${userData?.access_token}`,
          },
        }
      );
      showNotification(res?.data?.message, "success");
      handleClose();
    } catch (error) {
      showNotification(error?.response?.data?.message, "error");
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: 600 }}>Change Password</DialogTitle>

      <DialogContent>
        <Stack spacing={2} mt={1}>
          <Stack gap={"6px"}>
            <Typography
              sx={{
                display: "flex",
                fontSize: "14px",
              }}
            >
              Old Password
            </Typography>
            <TextField
              name="oldPassword"
              type="password"
              fullWidth
              value={formData.oldPassword}
              onChange={handleChange}
              error={!!errors.oldPassword}
              helperText={errors.oldPassword}
              placeholder="Enter old password"
              variant="outlined"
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
              name="newPassword"
              type="password"
              fullWidth
              value={formData.newPassword}
              onChange={handleChange}
              error={!!errors.newPassword}
              helperText={errors.newPassword}
              placeholder="Enter new password"
              variant="outlined"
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
          <Stack gap={"6px"}>
            <Typography
              sx={{
                display: "flex",
                fontSize: "14px",
              }}
            >
              Confirm Password
            </Typography>
            <TextField
              name="confirmPassword"
              type="password"
              fullWidth
              value={formData.confirmPassword}
              onChange={handleChange}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
              placeholder="Enter confirm password"
              variant="outlined"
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
            label="Old Password"
            name="oldPassword"
            type="password"
            fullWidth
            value={formData.oldPassword}
            onChange={handleChange}
          />

          <TextField
            label="New Password"
            name="newPassword"
            type="password"
            fullWidth
            value={formData.newPassword}
            onChange={handleChange}
          />

          <TextField
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            fullWidth
            value={formData.confirmPassword}
            onChange={handleChange}
          /> */}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: "24px", pb: "16px" }}>
        <Button
          sx={{
            textTransform: "none",
            px: "24px",
            color: colors?.primary,
            border: `1px solid transparent`,
            "&:hover": {
              bgcolor: "transparent",
              border: `1px solid ${colors?.primary}`,
            },
          }}
          onClick={handleClose}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{
            bgcolor: colors.primary,
            textTransform: "none",
            px: "24px",
            "&:hover": {
              background: colors?.darkBackground,
            },
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default Changepassword;
