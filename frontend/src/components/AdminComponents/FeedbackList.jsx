import React, { useEffect, useState } from "react";
import {
  Box,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  Stack,
  Divider,
  IconButton,
} from "@mui/material";
import axios from "axios";
import colors from "../Colors";
import CloseIcon from "@mui/icons-material/Close";

const FeedbackList = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [viewFeedback, setViewFeedback] = useState();

  const getFeedback = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/users/get-feedback"
      );
      setFeedbacks(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getFeedback();
  }, []);

  return (
    <Box marginTop={"30px"}>
      <Typography
        variant="h5"
        mb={2}
        display={"flex"}
        fontWeight={600}
        fontSize={"16px"}
      >
        Feedback List
      </Typography>

      <Paper sx={{ borderRadius: "12px" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>User Name</TableCell>
              <TableCell>Subject</TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {feedbacks.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.username}</TableCell>
                <TableCell>{item.subject}</TableCell>
                <TableCell>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{
                      textTransform: "none",
                      background: colors?.primary,
                      "&:hover": {
                        background: colors?.darkBackground,
                      },
                    }}
                    onClick={() => {
                      setViewFeedback(item);
                    }}
                  >
                    View message
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
      {viewFeedback && (
        <Dialog
          open={true}
          onClose={() => setViewFeedback()}
          maxWidth="xs"
          fullWidth
          sx={{
            " .MuiPaper-root": {
              borderRadius: "12px",
            },
          }}
        >
          <IconButton
            sx={{
              position: "absolute",
              right: "10px",
              top: "10px",
            }}
            onClick={() => {
              setViewFeedback();
            }}
          >
            <CloseIcon />
          </IconButton>
          <Stack p={"24px"} gap={"12px"}>
            <Stack
              sx={{
                alignItems: "center",
                fontSize: "50px",
              }}
            >
              {viewFeedback?.subject}
            </Stack>
            <Divider />
            <Stack
              sx={{
                fontSize: "16px",
                color: "black",
                fontWeight: 600,
              }}
            >
              Message:
              <Typography fontSize={"14px"} color={colors?.titleColor}>
                {viewFeedback?.message}
              </Typography>
            </Stack>
          </Stack>
        </Dialog>
      )}
    </Box>
  );
};

export default FeedbackList;
