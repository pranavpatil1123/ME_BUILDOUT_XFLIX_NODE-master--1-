import React, { useState } from "react";
import "./UploadModal.css";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import CloseIcon from "@mui/icons-material/Close";
import {
  Typography,
  TextField,
  Select,
  FormControl,
  InputLabel,
  MenuItem,
  FormHelperText,
  Button,
  Box,
} from "@mui/material";
import Modal from "@mui/material/Modal";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { config } from "../App";
import axios from "axios";
import { useSnackbar } from "notistack";

export default function UploadModal() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(new Date());
  const { enqueueSnackbar } = useSnackbar();
  const [postData, setPostData] = useState({
    videoLink: "",
    title: "",
    genre: "",
    contentRating: "",
    releaseDate: value,
    previewImage: "",
  });
  let dateString = "";
  const handleOpen = () => setOpen(true);

  const handleClose = () => setOpen(false);

  const handleLink = (link) => {
    let urlLink = new URL(link);
    console.log(urlLink);
    let videoParam = urlLink.searchParams.get("v");
    console.log(videoParam);
    const finalVideoLink = `youtube.com/embed/${videoParam}`;
    setPostData({ ...postData, videoLink: finalVideoLink });
  };

  const handleDateChange = (newValue) => {
    setValue(newValue);
    const years = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "June",
      "July",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const date = newValue.getDate();

    const month = years[newValue.getMonth()];

    const fullYear = newValue.getFullYear();

    dateString = date + " " + month + " " + fullYear;

    setPostData({ ...postData, releaseDate: dateString });
  };

  const handlePostData = async (dataPost) => {
    const data = dataPost;
    if (
      data.videoLink &&
      data.title &&
      data.genre &&
      data.contentRating &&
      data.releaseDate &&
      data.previewImage
    ) {
      try {
        // eslint-disable-next-line
        let response = await axios.post(`${config.endpoint}`, data, {
          headers: {
            "Content-Type": "application/json",
          },
        });
        handleClose();
        enqueueSnackbar("Uploaded Successfully", { variant: "success" });
      } catch (error) {
        enqueueSnackbar(error.response.data.message, { variant: "error" });
      }
    } else if(!data.videoLink) {
      enqueueSnackbar("link must be a valid url", { variant: "warning" });
    }else {
      enqueueSnackbar("All fields are required", { variant: "warning" });
    }
  };

  return (
    <div>
      <Button
        className="upload-button"
        sx={{ textTransform: "capitalize", letterSpacing: "1.5px" }}
        variant="contained"
        startIcon={<FileUploadIcon />}
        onClick={handleOpen}
      >
        Upload
      </Button>
      <Modal
        open={open}
        // onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box className="upload-modal">
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              id="modal-modal-title"
              variant="h6"
              component="h2"
              sx={{ marginBottom: "2px" }}
            >
              Upload Video
            </Typography>
            <CloseIcon onClick={handleClose} sx={{ cursor: "pointer" }} />
          </Box>
          <TextField
            className="input-width"
            id="videoLink"
            label="Video Link"
            variant="outlined"
            helperText="This link will be used to derive the video"
            onChange={(e) => handleLink(e.target.value)}
          />
          <TextField
            className="input-width"
            id="thumbnailImageLink"
            label="Thumbnail Image Link"
            variant="outlined"
            helperText="This link will be used to preview the thumbnail image"
            onChange={(e) =>
              setPostData({ ...postData, previewImage: e.target.value })
            }
          />
          <TextField
            className="input-width"
            id="title"
            label="Title"
            variant="outlined"
            helperText="This title will be representative text for video"
            onChange={(e) =>
              setPostData({ ...postData, title: e.target.value })
            }
          />
          <FormControl>
            <InputLabel id="genre">Genre</InputLabel>
            <Select
              className="input-width"
              labelId="genre"
              id="genreFilter"
              value={postData.genre}
              label="Genre"
              onChange={(e) =>
                setPostData({ ...postData, genre: e.target.value })
              }
            >
              <MenuItem value={"Education"}>Education</MenuItem>
              <MenuItem value={"Sports"}>Sports</MenuItem>
              <MenuItem value={"Comedy"}>Comedy</MenuItem>
              <MenuItem value={"Lifestyle"}>Lifestyle</MenuItem>
              {/* <MenuItem value={"Movies"}>Movies</MenuItem> */}
            </Select>
            <FormHelperText sx={{ marginBottom: "4px" }}>
              Genre will help in categorizing your videos
            </FormHelperText>
          </FormControl>

          <FormControl>
            <InputLabel id="age">Suitable age group for the clip</InputLabel>
            <Select
              className="input-width"
              labelId="age"
              id="ageFilter"
              value={postData.contentRating}
              label="Suitable age group for the clip"
              onChange={(e) =>
                setPostData({ ...postData, contentRating: e.target.value })
              }
            >
              {/* <MenuItem value={"Anyone"}>Anyone</MenuItem> */}
              <MenuItem value={"7+"}>7+</MenuItem>
              <MenuItem value={"12+"}>12+</MenuItem>
              <MenuItem value={"16+"}>16+</MenuItem>
              <MenuItem value={"18+"}>18+</MenuItem>
            </Select>
            <FormHelperText sx={{ marginBottom: "4px" }}>
              This will be used to filter videos on age group suitability
            </FormHelperText>
          </FormControl>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DesktopDatePicker
              label="Upload and Publish Date"
              inputFormat="dd/MM/yyyy"
              value={value}
              onChange={handleDateChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  className="input-width"
                  helperText="This will be used to sort videos"
                />
              )}
            />
          </LocalizationProvider>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              borderRadius: 1,
            }}
          >
            <Button
              variant="contained"
              onClick={() => handlePostData(postData)}
            >
              Upload Video
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={handleClose}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Modal>
    </div>
  );
}
