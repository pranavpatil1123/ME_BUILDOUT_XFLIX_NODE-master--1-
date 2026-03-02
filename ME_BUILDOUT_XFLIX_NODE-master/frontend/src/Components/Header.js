import React from "react";
// import {useSnackbar} from "notistack";
import { Box} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import "./Header.css";
import xlogo from "../assets/X.png";
import flixlogo from "../assets/Flix.png";
import { Link } from "react-router-dom";
import UploadModal from "./UploadModal";

const Header = (props) => {
  // const {enqueueSnackbar} = useSnackbar();

  return (
    <Box className="header">
      <Box className="header-title">
        <Link to="/">
          <img src={xlogo} alt="x-icon" />
          <img src={flixlogo} alt="flix-icon" />
        </Link>
      </Box>
      {!props.videoPage &&
        <Box className="search-bar-desktop">
          <input
            className="input-search"
            placeholder="Search"
            onChange={(e) => props.onChange(e.target.value)}
          />
          <button type="button" className="search-icon">
            <SearchIcon sx={{ marginTop: "2px", color: "#3e6ca8" }} />
          </button>
        </Box>
      }
      <Box>
        <UploadModal />
      </Box>
    </Box>
  );
};

export default Header;
