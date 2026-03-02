import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { config } from "../App";
import { useSnackbar } from "notistack";
import { Box, Typography, Button } from "@mui/material";
import { LoadingVideo } from "./Videos";
import { TimeFormat } from "./VideoGrid";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import axios from "axios";
import Header from "./Header";
import Videos from "./Videos";
import "./VideoPage.css";

const VideoPage = () => {
  const [selectedVideo, setSelectedVideo] = useState({});
  const [loader, setLoader] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const [upvote, setUpvote] = useState(0);
  const [downvote, setDownvote] = useState(0);
  let { id } = useParams();

  const fetchApiVideoID = async () => {
    setLoader(true);
    try {
      let response = await axios.get(`${config.endpoint}/${id}`);
      setSelectedVideo(response.data);
      setUpvote(response.data.votes.upVotes)
      setDownvote(response.data.votes.downVotes)
      setLoader(false);
    } catch (error) {
      enqueueSnackbar(`Error:${error.response.data.message}`, {
        variant: "error",
      });
      setLoader(false);
    }
  };

  const updateViews = async () => {
    // eslint-disable-next-line
    let response = await axios.patch(`${config.endpoint}/${id}/views`);
  }

  useEffect(() => {
    fetchApiVideoID();
    updateViews();
    window.scrollTo(0, 0)
    // eslint-disable-next-line
  }, [id]);

  const patchVoteData = async (vote) => {
    const voteData = { vote: vote, change: "increase" };
    try {
      // eslint-disable-next-line
      let response = await axios.patch(
        `${config.endpoint}/${id}/votes`,
        voteData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    } catch (error) {
      enqueueSnackbar(`Error:${error.response.data.message}`, {
        variant: "error",
      });
    }
  };

  const handleUpvote = () => {
    setUpvote(upvote + 1);
    patchVoteData("upVote");
  };

  const handleDownvote = () => {
    setDownvote(downvote + 1);
    patchVoteData("downVote");
  };

  return (
    <>
      <Header videoPage={true} />
      {/* <SearchBar /> */}
      {loader ? (
        <LoadingVideo />
      ) : (
        <Box
          className="iframe-box"
        >
          <Box>
            <iframe
              className="iframeStyle"
              src={`https://www.${selectedVideo.videoLink}`}
              title={selectedVideo.title}
            />
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box>
              <Typography>{selectedVideo.title}</Typography>
              <Typography>
                {selectedVideo.contentRating} |{" "}
                {<TimeFormat releaseDate={selectedVideo.releaseDate} />}
              </Typography>
            </Box>
            <Box>
              <Button
                onClick={handleUpvote}
                sx={{
                  color: "#FFFFFF",
                  backgroundColor: "#424242",
                  borderRadius: "16px",
                  padding: "2px",
                  margin: "2px",
                }}
                startIcon={
                  <ThumbUpIcon sx={{ color: "#797979" }} fontSize="small" />
                }
              >
                {upvote}
              </Button>
              <Button
                onClick={handleDownvote}
                sx={{
                  color: "#FFFFFF",
                  backgroundColor: "#424242",
                  borderRadius: "16px",
                  padding: "2px",
                  margin: "2px",
                }}
                startIcon={
                  <ThumbDownIcon sx={{ color: "#797979" }} fontSize="small" />
                }
              >
                {downvote}
              </Button>
            </Box>
          </Box>
          <hr color="gray" />
        </Box>
      )}
      <Videos videoPage={true} />;
    </>
  );
};

export default VideoPage;
