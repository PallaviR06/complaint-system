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
import colors from "../Colors";
import { useNotification } from "../NotificationContext";

const Feedback = () => {
  const userData = JSON.parse(localStorage.getItem("user"));

  const { showNotification } = useNotification();
  const [formData, setFormData] = useState({
    username: `${userData?.first_name || ""} ${
      userData?.last_name || ""
    }`.trim(),
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    // First Name
    if (!formData.subject) {
      newErrors.subject = "Subject is required";
    }

    // Last Name
    if (!formData.message) {
      newErrors.message = "Message is required";
    }

    if (!formData.city_id) {
      newErrors.city_id = "city is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitFeedback = async () => {
    const isValid = validate();

    if (!isValid) {
      return;
    }
    try {
      await axios.post("http://localhost:3000/api/users/feedback", formData);
      showNotification("Feedback submitted successfully", "success");
      setFormData({ username: "", subject: "", message: "" });
    } catch (err) {
      alert("Error submitting feedback");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        // background: "#f5f5f5",
        // background: "linear-gradient(135deg, #e6f4ea, #c8e6d5)",
        // backgroundImage:
        //   "url('https://images.unsplash.com/photo-1557683316-973673baf926')",
        // backgroundSize: "cover",
      }}
    >
      <Card
        sx={{
          width: 600,
          borderRadius: "12px",
          boxShadow: 3,
          background: "rgba(255,255,255,0.9)",
        }}
      >
        <CardContent>
          <Typography variant="h5" textAlign="center" mb={2} fontWeight={600}>
            Feedback Form
          </Typography>

          <Stack gap={"6px"}>
            <Typography
              sx={{
                display: "flex",
                fontSize: "14px",
              }}
            >
              Subject
            </Typography>
            <TextField
              fullWidth
              placeholder="Enter Subject"
              variant="outlined"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              error={!!errors.subject}
              helperText={errors.subject}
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

          <Stack gap={"6px"} marginTop={"12px"}>
            <Typography
              sx={{
                display: "flex",
                fontSize: "14px",
              }}
            >
              Message
            </Typography>
            <TextField
              fullWidth
              placeholder="Enter Message"
              variant="outlined"
              name="message"
              value={formData.message}
              onChange={handleChange}
              error={!!errors.message}
              helperText={errors.message}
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
            disabled={!formData?.message && !formData?.subject}
            variant="contained"
            sx={{
              mt: 2,
              textTransform: "none",
              background: colors?.primary,
              "&:hover": {
                background: colors?.darkBackground,
              },
            }}
            onClick={submitFeedback}
          >
            Submit Feedback
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Feedback;
