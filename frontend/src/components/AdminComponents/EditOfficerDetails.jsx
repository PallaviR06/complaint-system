import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNotification } from "../NotificationContext";
import colors from "../Colors";

const EditOfficerDetails = ({
  open,
  handleClose,
  editData,
  allOfficers,
  setAllOfficers,
}) => {
  const userData = JSON.parse(localStorage.getItem("user"));
  const { showNotification } = useNotification();
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email_id: "",
    state: "",
    city: "",
  });

  useEffect(() => {
    if (editData) {
      setFormData({
        first_name: editData?.first_name,
        last_name: editData?.last_name,
        email_id: editData?.email_id,
        state: editData?.state,
        city: editData?.city,
        phone_no: editData?.phone_no,
      });
    }
  }, [editData]);

  const [getAllStates, setGetAllStates] = useState([]);
  const [getAllCities, setGetAllCities] = useState([]);
  const [state, setState] = useState();
  const [city, setCity] = useState();
  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email_id)) {
      newErrors.email_id = "Invalid email format";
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
      const res = await axios.put(
        `http://localhost:3000/api/users/update-user/${editData?.user_id}`,
        {
          ...formData,
        }
      );

      showNotification(res?.data?.message, "success");
      const data = allOfficers?.map((i) =>
        i?.user_id === editData?.user_id
          ? {
              ...i,
              ...formData,
            }
          : { ...i }
      );
      setAllOfficers(data);
      setFormData({
        first_name: "",
        last_name: "",
        email_id: "",
        state: "",
        city: "",
        country: editData?.country,
      });
      setState();
      setCity();
      handleClose();
    } catch (err) {
      console.error("Error:", err);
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
      const res = await axios.get(
        `http://localhost:3000/complaint/cities/${e.target.value}`,
        {
          headers: {
            Authorization: `Bearer ${userData?.access_token}`,
          },
        }
      );
      setGetAllCities(res?.data?.data);
    } catch (error) {
      console.log(error);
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
      const res = await axios.get("http://localhost:3000/complaint/state", {
        headers: {
          Authorization: `Bearer ${userData?.access_token}`,
        },
      });
      setGetAllStates(res?.data?.data);
      if (editData) {
        // 🔹 Find state by name
        const findState = res?.data?.data.find(
          (i) => i?.state_name === editData?.state
        );

        if (findState) {
          setState(findState.state_id);

          // 🔹 Load cities for that state
          const cityRes = await axios.get(
            `http://localhost:3000/complaint/cities/${findState.state_id}`,
            {
              headers: {
                Authorization: `Bearer ${userData?.access_token}`,
              },
            }
          );

          const cities = cityRes?.data?.data;
          setGetAllCities(cities);

          // 🔹 Find city by name
          const findCity = cities.find((c) => c?.city_name === editData?.city);

          if (findCity) {
            setCity(findCity.city_id);
          }
        }
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  useEffect(() => {
    getAllState();
  }, [editData]);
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
      <DialogTitle sx={{ fontSize: "20px", fontWeight: 500 }}>
        Edit Users Details
      </DialogTitle>
      <Paper elevation={3} sx={{ boxShadow: "none" }}>
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <DialogContent sx={{ paddingTop: "0px" }}>
            <Grid container spacing={2}>
              <Grid
                item
                xs={6}
                sx={
                  {
                    // maxWidth: "48% !important",
                  }
                }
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
              <Grid item xs={6}>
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
              </Grid>

              <Grid item xs={6}>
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
              </Grid>

              <Grid item xs={6}>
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
              </Grid>

              <Grid item xs={6}>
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
              </Grid>

              <Grid item xs={6}>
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
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions sx={{ px: "24px", pb: "16px" }}>
            <Button
              sx={{
                textTransform: "none",
                px: "24px",
                color: colors?.primary,
                border: `1px solid transparent`,
                "&:hover": {
                  border: `1px solid ${colors?.primary}`,
                  background: "transparent",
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
        </Box>
      </Paper>
    </Dialog>
  );
};

export default EditOfficerDetails;
