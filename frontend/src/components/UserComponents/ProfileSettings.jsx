import {
  Avatar,
  Box,
  Button,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import ImageIcon from "@mui/icons-material/Image";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import colors from "../Colors";
import Changepassword from "../Changepassword";
import axios from "axios";
import { useNotification } from "../NotificationContext";

const ProfileSettings = () => {
  const userData = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
    first_name: userData?.first_name,
    last_name: userData?.last_name,
    email_id: userData?.email_id,
    phone_no: userData?.phone_no,
    state: userData?.state,
    city: userData?.city,
  });

  const [errors, setErrors] = useState({});
  const [openChangePasswordModel, SetOpenChangePasswordModel] = useState(false);
  const [getAllStates, setGetAllStates] = useState([]);
  const [getAllCities, setGetAllCities] = useState([]);
  const [profileImage, setProfileImage] = useState(
    userData?.profile_image || null
  );

  const [state, setState] = useState();
  const [city, setCity] = useState();
  const { showNotification } = useNotification();

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email_id)) {
      newErrors.email_id = "Invalid email format";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteImage = () => {
    setProfileImage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isValid = validate();

    if (!isValid) {
      return;
    }

    try {
      const res = await axios.put(
        `http://localhost:3000/api/users/update-user/${userData?.user_id}`,
        {
          ...formData,
          profile_image: profileImage,
        }
      );
      localStorage?.setItem("user", JSON.stringify(res?.data?.data));
      showNotification(res?.data?.message, "success");
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const getAllState = async () => {
    try {
      const res = await axios.get("http://localhost:3000/complaint/state", {
        headers: {
          Authorization: `Bearer ${userData?.access_token}`,
        },
      });
      setGetAllStates(res?.data?.data);

      if (userData) {
        // 🔹 Find state by name
        const findState = res?.data?.data.find(
          (i) => i?.state_name === userData?.state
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
          const findCity = cities.find((c) => c?.city_name === userData?.city);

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
  }, []);

  const handleDelete = async (row) => {
    try {
      await axios.delete(
        `http://localhost:3000/api/users/delete-user/${userData?.user_id}`
      );
      localStorage?.removeItem("user");
      navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        // bgcolor: "#f5f5f5",
        height: "100%",
        p: "20px",
      }}
    >
      <Paper
        elevation={3}
        sx={{ p: 2, boxShadow: "none", borderRadius: "12px" }}
      >
        <Box sx={{ width: "100%", height: "200px" }}>
          <svg viewBox="0 0 1150 200" width="100%" height="100%">
            <defs>
              <linearGradient
                id="bannerGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#065F46" />
                <stop offset="50%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#baf0de" />
              </linearGradient>
            </defs>

            <rect
              width="100%"
              height="200"
              rx="20"
              fill="url(#bannerGradient)"
            />
          </svg>
        </Box>
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack
            width={"100%"}
            direction={"row"}
            justifyContent={"space-between"}
            my={"16px"}
          >
            <Stack
              direction={"row"}
              alignItems={"center"}
              marginTop={"-50px"}
              gap={"12px"}
              pl={"30px"}
            >
              <Stack
                height={"150px"}
                width={"150px"}
                position={"relative"}
                sx={{
                  "&:hover": {
                    " .edit-icon": {
                      opacity: 1,
                      visibility: "visible",
                    },
                  },
                }}
              >
                <Stack
                  sx={{
                    fontSize: "50px",
                    cursor: "pointer",
                    height: "100%",
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "50%",
                    bgcolor: "#bdbdbd",
                    "&:hover": {
                      bgcolor: "#767676",
                    },
                  }}
                >
                  {/* {userData?.first_name?.charAt(0)?.toUpperCase() || ""}
                  {userData?.last_name?.charAt(0)?.toUpperCase() || ""} */}
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="profile"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "50%",
                      }}
                    />
                  ) : (
                    <>
                      {userData?.first_name?.charAt(0)?.toUpperCase() || ""}
                      {userData?.last_name?.charAt(0)?.toUpperCase() || ""}
                    </>
                  )}
                </Stack>
                <input
                  type="file"
                  accept="image/*"
                  id="upload-image"
                  style={{ display: "none" }}
                  onChange={handleImageChange}
                />
                <Stack
                  position={"absolute"}
                  className="edit-icon"
                  top={"61px"}
                  left={"40px"}
                  gap={"6px"}
                  direction={"row"}
                  sx={{
                    opacity: 0,
                    visibility: "hidden",
                  }}
                >
                  <IconButton
                    sx={{
                      height: "32px !important",
                      width: "32px !important",
                      p: "0",
                      borderRadius: "4px",
                      background: colors?.whiteColor,
                      "&:hover": {
                        background: colors?.whiteColor,
                      },
                    }}
                    onClick={() =>
                      document.getElementById("upload-image").click()
                    }
                  >
                    <ImageIcon />
                  </IconButton>
                  <IconButton
                    sx={{
                      height: "32px !important",
                      width: "32px !important",
                      p: "0",
                      borderRadius: "4px",
                      background: colors?.whiteColor,
                      "&:hover": {
                        background: colors?.whiteColor,
                      },
                    }}
                    onClick={handleDeleteImage}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Stack>
              </Stack>
              <Stack alignItems={"flex-start"}>
                <Typography fontSize={"24px"} fontWeight={600}>
                  Profile
                </Typography>
                <Typography fontSize={"14px"} color={colors?.titleColor}>
                  Update your photo and personal details.
                </Typography>
              </Stack>
            </Stack>
            <Button
              fullWidth
              variant="contained"
              type="submit"
              sx={{
                textTransform: "none",
                width: "fit-content",
                height: "32px",
                mr: "30px",
                bgcolor: colors.primary,
                "&:hover": {
                  background: colors?.darkBackground,
                },
              }}
            >
              Save
            </Button>
          </Stack>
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
              {/* <TextField
              fullWidth
              label="Last Name"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              required
            /> */}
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
                  placeholder="Enter Phone No."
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
              {/* <TextField
              fullWidth
              label="State"
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            /> */}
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
              {/* <TextField
              fullWidth
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            /> */}
            </Grid>
          </Grid>
        </Box>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Stack
              border={`1px solid ${colors?.borderColor}`}
              borderRadius={"6px"}
              p={"12px"}
              gap={"6px"}
              mt={"16px"}
              direction={"row"}
              justifyContent={"space-between"}
              alignItems={"center"}
            >
              <Typography fontSize={14} color={colors.titleColor}>
                Change password
              </Typography>
              <Button
                fullWidth
                variant="contained"
                type="submit"
                sx={{
                  textTransform: "none",
                  width: "fit-content",
                  height: "32px",
                  mr: "30px",
                  bgcolor: colors.primary,
                  "&:hover": {
                    background: colors?.darkBackground,
                  },
                }}
                onClick={() => SetOpenChangePasswordModel(true)}
              >
                Change password
              </Button>
            </Stack>
          </Grid>
          <Grid item xs={6}>
            <Stack
              // border={`1px solid ${colors?.borderColor}`}
              p={"12px"}
              gap={"6px"}
              mt={"16px"}
              direction={"row"}
              justifyContent={"flex-end"}
            >
              <Button
                fullWidth
                variant="contained"
                type="submit"
                sx={{
                  textTransform: "none",
                  width: "fit-content",
                  height: "32px",
                  mr: "30px",
                  bgcolor: "red",
                  "&:hover": {
                    background: "#cf1f1f",
                  },
                }}
                onClick={handleDelete}
              >
                Delete account
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Paper>
      <Changepassword
        open={openChangePasswordModel}
        handleClose={() => SetOpenChangePasswordModel(false)}
      />
    </Box>
  );
};

export default ProfileSettings;
