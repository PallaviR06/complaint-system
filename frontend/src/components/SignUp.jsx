import React, { useEffect, useState } from "react";
import api from "../api/axios";
import {
  Box,
  Button,
  Grid,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import colors from "./Colors";
import { useNotification } from "./NotificationContext";
import backgroundImage from "../assest/backgroundimage.png";

const SignUp = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email_id: "",
    password: "",
    confirm_password: "",
    country: "India",
    state: "",
    city: "",
    phone_no: "",
  });

  const [errors, setErrors] = useState({});
  const [getAllStates, setGetAllStates] = useState([]);
  const [getAllCities, setGetAllCities] = useState([]);

  const [state, setState] = useState();
  const [city, setCity] = useState();
  const { showNotification } = useNotification();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    const usernameRegex = /^(?!_)(?!.*_$)[A-Za-z0-9_]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    // First Name
    if (!formData.first_name) {
      newErrors.first_name = "First name is required";
    } else if (!usernameRegex.test(formData.first_name)) {
      newErrors.first_name =
        "Only letters, numbers, underscore allowed. Cannot start/end with _";
    }

    // Last Name
    if (!formData.last_name) {
      newErrors.last_name = "Last name is required";
    } else if (!usernameRegex.test(formData.last_name)) {
      newErrors.last_name =
        "Only letters, numbers, underscore allowed. Cannot start/end with _";
    }
    // Email validation
    if (!emailRegex.test(formData.email_id)) {
      newErrors.email_id = "Invalid email format";
    }

    // Password validation
    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    // Confirm password validation
    if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = "Passwords do not match";
    }

    // Phone Number
    if (!formData.phone_no) {
      newErrors.phone_no = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone_no)) {
      newErrors.phone_no =
        "Phone must be 10 digits and start with 6, 7, 8, or 9";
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
      const res = await api.post("/api/users/create-user", {
        ...formData,
        role_id: 2,
      });

      showNotification(res?.data?.message, "success");
      navigate("/login");
    } catch (err) {
      showNotification(
        err.response?.data?.error || "Sign up failed",
        "error"
      );
    }
  };

  const handleStateChange = async (e) => {
    const getState = getAllStates?.find((i) => i?.state_id === e.target?.value);
    setFormData({
      ...formData,
      state: getState?.state_name,
    });
    setState(e.target.value);
    try {
      const res = await api.get(`/complaint/cities/${e.target.value}`);
      setGetAllCities(res?.data?.data);
    } catch (error) {
      showNotification("Failed to load cities", "error");
    }
  };

  const handleCityChange = (e) => {
    const getCity = getAllCities?.find((i) => i?.city_id === e.target?.value);
    setFormData({
      ...formData,
      city: getCity?.city_name,
    });
    setCity(e.target.value);
  };

  const getAllState = async () => {
    try {
      const res = await api.get("/complaint/state");
      setGetAllStates(res?.data?.data);
    } catch (err) {
      showNotification("Failed to load states", "error");
    }
  };

  useEffect(() => {
    getAllState();
  }, []);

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
              xs={6}
              sx={{
                width: "48%",
              }}
            >
              <Stack gap={"6px"}>
                <Typography
                  sx={{
                    display: "flex",
                    fontSize: "14px",
                  }}
                >
                  First Name
                </Typography>
                <TextField
                  fullWidth
                  placeholder="Enter first name"
                  variant="outlined"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                  error={!!errors.first_name}
                  helperText={errors.first_name}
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
            </Grid>
            <Grid item xs={6} width={"48%"}>
              <Stack gap={"6px"}>
                <Typography
                  sx={{
                    display: "flex",
                    fontSize: "14px",
                  }}
                >
                  Last Name
                </Typography>
                <TextField
                  fullWidth
                  placeholder="Enter last name"
                  variant="outlined"
                  name="last_name"
                  required
                  value={formData.last_name}
                  onChange={handleChange}
                  error={!!errors.last_name}
                  helperText={errors.last_name}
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
                label="Last Name"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                required
              /> */}
            </Grid>

            <Grid
              item
              xs={12}
              sx={{
                width: "48%",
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

            <Grid item xs={12} sx={{ width: "48%" }}>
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

            <Grid item xs={12} sx={{ width: "48%" }}>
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
                  fullWidth
                  placeholder="Enter last name"
                  variant="outlined"
                  name="confirm_password"
                  value={formData.confirm_password}
                  onChange={handleChange}
                  error={!!errors.confirm_password}
                  helperText={errors.confirm_password}
                  type="password"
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
                label="Confirm Password"
                name="confirm_password"
                value={formData.confirm_password}
                onChange={handleChange}
                error={!!errors.confirm_password}
                helperText={errors.confirm_password}
                required
              /> */}
            </Grid>

            <Grid item xs={12} sx={{ width: "48%" }}>
              <Stack gap={"6px"}>
                <Typography
                  sx={{
                    display: "flex",
                    fontSize: "14px",
                  }}
                >
                  Phone No
                </Typography>
                <TextField
                  type="number"
                  fullWidth
                  placeholder="Enter Phone No"
                  variant="outlined"
                  name="phone_no"
                  value={formData.phone_no}
                  onChange={handleChange}
                  error={!!errors.phone_no}
                  helperText={errors.phone_no}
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
                label="Country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
              /> */}
            </Grid>

            <Grid item xs={6} sx={{ width: "48%" }}>
              <Stack gap={"6px"}>
                <Typography
                  sx={{
                    display: "flex",
                    fontSize: "14px",
                  }}
                >
                  State
                </Typography>
                <Select
                  key={state}
                  name="state"
                  value={state}
                  onChange={handleStateChange}
                  sx={{
                    fontSize: "14px",

                    "& .MuiSelect-select": {
                      textAlign: "left",
                      display: "flex",
                      alignItems: "center",
                      fontSize: "14px",
                      padding: "8px 14px",
                    },
                    " .MuiOutlinedInput-input": {
                      padding: "8px 14px",
                    },
                  }}
                >
                  {getAllStates?.map((state) => (
                    <MenuItem key={state?.state_id} value={state?.state_id}>
                      {state?.state_name}
                    </MenuItem>
                  ))}
                </Select>
              </Stack>
              {/* <TextField
                fullWidth
                label="State"
                name="state"
                value={formData.state}
                onChange={handleChange}
                required
              /> */}
            </Grid>

            <Grid item xs={6} sx={{ width: "48%" }}>
              <Stack gap={"6px"}>
                <Typography
                  sx={{
                    display: "flex",
                    fontSize: "14px",
                  }}
                >
                  City
                </Typography>
                <Select
                  disabled={!state}
                  key={city}
                  name="city"
                  value={city}
                  onChange={handleCityChange}
                  sx={{
                    fontSize: "14px",

                    "& .MuiSelect-select": {
                      textAlign: "left",
                      display: "flex",
                      alignItems: "center",
                      fontSize: "14px",
                      padding: "8px 14px",
                    },
                    " .MuiOutlinedInput-input": {
                      padding: "8px 14px",
                    },
                  }}
                >
                  {getAllCities?.map((city) => (
                    <MenuItem key={city?.city_id} value={city?.city_id}>
                      {city?.city_name}
                    </MenuItem>
                  ))}
                </Select>
              </Stack>
              {/* <TextField
                fullWidth
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              /> */}
            </Grid>

            <Grid item xs={12}>
              <Button
                fullWidth
                variant="contained"
                type="submit"
                sx={{
                  background: colors?.primary,
                  textTransform: "none",
                  "&:hover": {
                    background: colors?.darkBackground,
                  },
                }}
              >
                Sign up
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
                Already have an account?{" "}
                <span
                  style={{
                    textDecoration: "underline",
                    color: "blue",
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    navigate("/login");
                  }}
                >
                  Log In
                </span>
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
};

export default SignUp;
