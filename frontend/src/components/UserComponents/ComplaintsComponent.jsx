import {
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
import { useNavigate } from "react-router-dom";
import colors from "../Colors";
import api from "../../api/axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useNotification } from "../NotificationContext";
import { useSelector } from "react-redux";

const ComplaintsComponent = () => {
  const userData = JSON.parse(localStorage.getItem("user"));
  const { showNotification } = useNotification();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    date: "",
    main_type_id: "",
    user_id: userData?.user_id,
    sub_type_id: 1,
    description: "",
    address: "",
    victim_name: "",
    victim_gender: "",
    victim_age: "",
    state_id: "",
    city_id: "",
    status: "Complaint logged",
    main_type: "",
    sub_type: "Other",
  });

  const [getAllStates, setGetAllStates] = useState([]);
  const [getAllCities, setGetAllCities] = useState([]);
  const [getMainTypes, setGetMainTypes] = useState([]);
  const [getSubTypes, setGetSubTypes] = useState([]);
  const [errors, setErrors] = useState({});
  const { complaintType } = useSelector((state) => state?.complaint);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    // First Name
    if (!formData.address) {
      newErrors.address = "Address is required";
    }

    // Last Name
    if (!formData.state_id) {
      newErrors.state_id = "state is required";
    }

    if (!formData.city_id) {
      newErrors.city_id = "city is required";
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
      const res = await api.post("/complaint/add-complaint", { ...formData });
      showNotification(res?.data?.message, "success");
      navigate("/");
    } catch (err) {
      showNotification(
        err?.response?.data?.message ||
          err?.response?.data?.error ||
          "Failed to submit complaint",
        "error"
      );
    }
  };

  const getAllState = async () => {
    try {
      const res = await api.get("/complaint/state");
      setGetAllStates(res?.data?.data);
    } catch (err) {
      showNotification("Failed to load states", "error");
    }
  };

  const getAllComplaints = async () => {
    try {
      const res = await api.get("/complaint/main-types");
      setGetMainTypes(res?.data?.data);
      if (complaintType) {
        const mainType = res?.data?.data?.find((i) => i?.id === complaintType);
        setFormData({
          ...formData,
          main_type_id: complaintType,
          main_type: mainType?.name,
        });
        try {
          const sub = await api.get(
            `/complaint/sub-types?main_type_id=${complaintType}`
          );
          setGetSubTypes(sub?.data?.data);
        } catch (_) {
          showNotification("Failed to load sub-types", "error");
        }
      }
    } catch (_) {
      showNotification("Failed to load main types", "error");
    }
  };

  const handleStateChange = async (e) => {
    setFormData({
      ...formData,
      state_id: e.target.value,
    });
    try {
      const res = await api.get(`/complaint/cities/${e.target.value}`);
      setGetAllCities(res?.data?.data);
    } catch (_) {
      showNotification("Failed to load cities", "error");
    }
  };

  const handleTypeChange = async (e) => {
    const main_type = getMainTypes?.find((i) => i?.id === e.target?.value);
    setFormData({
      ...formData,
      main_type_id: e.target.value,
      main_type: main_type?.name,
    });
    try {
      const res = await api.get(
        `/complaint/sub-types?main_type_id=${e.target.value}`
      );
      setGetSubTypes(res?.data?.data);
    } catch (_) {
      showNotification("Failed to load sub-types", "error");
    }
  };

  const handleSubTypeChange = async (e) => {
    const sub_type = getSubTypes?.find((i) => i?.id === e.target?.value);
    setFormData({
      ...formData,
      sub_type_id: e.target.value,
      sub_type: sub_type?.name,
    });
  };

  useEffect(() => {
    getAllState();
    getAllComplaints();
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#FFFFFF",
      }}
    >
      <Stack
        fontSize={"24px"}
        color={colors?.titleColor}
        fontWeight={600}
        marginTop={"24px"}
        marginBottom={"10px"}
      >
        Complaint Form
      </Stack>
      <Typography fontSize={"14px"} color={colors?.titleColor}>
        Please fill out this form to provide details regarding complaint.
      </Typography>
      <Paper
        elevation={3}
        sx={{
          p: 3,
          boxShadow: "none",
          height: "calc(100svh - 100px)",
          overflow: "auto",
          width: "calc(100% - 50px)",
        }}
      >
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Stack gap={"6px"}>
                <Typography
                  sx={{
                    display: "flex",
                    fontSize: "14px",
                  }}
                >
                  Date
                </Typography>
                <Stack
                  height={"40px"}
                  border={`1px solid ${"#ccc"}`}
                  borderRadius={"4px"}
                >
                  <DatePicker
                    selected={formData?.date}
                    onChange={(date) => setFormData({ ...formData, date })}
                    className="custom-datepicker"
                    wrapperClassName="custom-wrapper"
                    placeholderText="Select Date"
                  />
                </Stack>
              </Stack>
            </Grid>

            <Grid item xs={formData?.main_type_id === 7 ? 12 : 6}>
              <Stack gap={"6px"}>
                <Typography
                  sx={{
                    display: "flex",
                    fontSize: "14px",
                  }}
                >
                  Complaint Type
                </Typography>
                <Select
                  name="main_type_id"
                  value={formData.main_type_id}
                  onChange={handleTypeChange}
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
                  {getMainTypes?.map((type) => (
                    <MenuItem key={type?.id} value={type?.id}>
                      {type?.name}
                    </MenuItem>
                  ))}
                </Select>
              </Stack>
            </Grid>

            {formData?.main_type_id !== 7 && (
              <Grid item xs={6}>
                <Stack gap={"6px"}>
                  <Typography
                    sx={{
                      display: "flex",
                      fontSize: "14px",
                    }}
                  >
                    Complaint Sub Type
                  </Typography>
                  <Select
                    disabled={!formData?.main_type_id}
                    name="sub_type_id"
                    value={formData.sub_type_id}
                    onChange={handleSubTypeChange}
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
                    {getSubTypes?.map((type) => (
                      <MenuItem key={type?.id} value={type?.id}>
                        {type?.name}
                      </MenuItem>
                    ))}
                  </Select>
                </Stack>
              </Grid>
            )}

            <Grid item xs={12}>
              <Stack gap={"6px"}>
                <Typography
                  sx={{
                    display: "flex",
                    fontSize: "14px",
                  }}
                >
                  Complaint Description
                </Typography>
                <TextField
                  fullWidth
                  placeholder="Enter Description"
                  variant="outlined"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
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

            <Grid item xs={12}>
              <Stack gap={"6px"}>
                <Typography
                  sx={{
                    display: "flex",
                    fontSize: "14px",
                  }}
                >
                  Address
                </Typography>
                <TextField
                  fullWidth
                  placeholder="Enter Address"
                  variant="outlined"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  error={!!errors.address}
                  helperText={errors.address}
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
            {complaintType === 5 ||
              (formData?.main_type_id === 5 && (
                <>
                  <Grid item xs={4}>
                    <Stack gap={"6px"}>
                      <Typography
                        sx={{
                          display: "flex",
                          fontSize: "14px",
                        }}
                      >
                        Victim Name
                      </Typography>
                      <TextField
                        fullWidth
                        placeholder="Enter victim name"
                        variant="outlined"
                        name="victim_name"
                        value={formData.victim_name}
                        onChange={handleChange}
                        required
                        error={!!errors.victim_name}
                        helperText={errors.victim_name}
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

                  <Grid item xs={4}>
                    <Stack gap={"6px"}>
                      <Typography
                        sx={{
                          display: "flex",
                          fontSize: "14px",
                        }}
                      >
                        Victim Gender
                      </Typography>
                      <TextField
                        fullWidth
                        placeholder="Enter Gender"
                        variant="outlined"
                        name="victim_gender"
                        required
                        value={formData.victim_gender}
                        onChange={handleChange}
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

                  <Grid item xs={4}>
                    <Stack gap={"6px"}>
                      <Typography
                        sx={{
                          display: "flex",
                          fontSize: "14px",
                        }}
                      >
                        Victim Age
                      </Typography>
                      <TextField
                        type="number"
                        fullWidth
                        placeholder="Enter Age"
                        variant="outlined"
                        name="victim_age"
                        required
                        value={formData.victim_age}
                        onChange={handleChange}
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
                </>
              ))}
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
                  name="state_id"
                  value={formData.state_id}
                  onChange={handleStateChange}
                  error={!!errors.state_id}
                  helperText={errors.state_id}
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
                  name="city_id"
                  value={formData.city_id}
                  onChange={handleChange}
                  error={!!errors.city_id}
                  helperText={errors.city_id}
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
          <Stack width={"100%"} mt={"16px"} alignItems={"flex-end"}>
            <Button
              fullWidth
              variant="contained"
              type="submit"
              sx={{
                textTransform: "none",
                width: "fit-content",
                height: "32px",
                px: "32px",
                bgcolor: colors.primary,
                "&:hover": {
                  background: colors?.darkBackground,
                },
              }}
            >
              Complaint Submit
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default ComplaintsComponent;
