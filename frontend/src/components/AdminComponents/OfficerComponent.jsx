import { IconButton, Paper, Stack, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import EditOfficerDetails from "./EditOfficerDetails";

const OfficerComponent = () => {
  const [allOfficers, setAllOfficers] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [editData, setEditData] = useState();

  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    { field: "first_name", headerName: "First name", width: 200 },
    { field: "last_name", headerName: "Last name", width: 200 },
    { field: "email_id", headerName: "Email", width: 500 },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <>
          <IconButton color="primary" onClick={() => handleEdit(params.row)}>
            <EditIcon />
          </IconButton>

          <IconButton color="error" onClick={() => handleDelete(params.row)}>
            <DeleteIcon />
          </IconButton>
        </>
      ),
    },
  ];

  const handleEdit = (row) => {
    setEditData(row);
    setOpenModal(true);
  };

  const handleDelete = async (row) => {
    try {
      await axios.delete(
        `http://localhost:3000/api/users/delete-user/${row?.user_id}`
      );

      // remove from state
      setAllOfficers((prev) =>
        prev.filter((user) => user.user_id !== row?.user_id)
      );
    } catch (err) {
      console.error(err);
    }
  };

  const getAllOfficers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/users/all-officer"
      );

      //   setAllOfficers(res?.data?.data);
      const dataWithId = res?.data?.data?.map((item, index) => ({
        id: index + 1,
        ...item,
      }));

      setAllOfficers(dataWithId);
    } catch (error) {}
  };

  useEffect(() => {
    getAllOfficers();
  }, []);

  const paginationModel = { page: 0, pageSize: 10 };

  return (
    <Stack m={"24px"}>
      <Typography mb={2} variant="h4" fontWeight={600}>
        Manage Users
      </Typography>
      <Paper sx={{ height: 620, width: "100%", borderRadius: "12px" }}>
        <DataGrid
          rows={allOfficers}
          columns={columns}
          initialState={{ pagination: { paginationModel } }}
          pageSizeOptions={[10, 15]}
          checkboxSelection
          sx={{ border: 0 }}
        />
      </Paper>
      <EditOfficerDetails
        open={openModal}
        handleClose={() => setOpenModal(false)}
        editData={editData}
        setAllOfficers={setAllOfficers}
        allOfficers={allOfficers}
      />
    </Stack>
  );
};

export default OfficerComponent;
