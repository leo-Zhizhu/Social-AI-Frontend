import { useState, useEffect } from "react";

import PhotoAlbum from "react-photo-album";
import Lightbox from "yet-another-react-lightbox";

import OpenAI from "openai";

// import optional lightbox plugins
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import styled from "styled-components";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import InputBase from "@mui/material/InputBase";
import IconButton from "@mui/material/IconButton";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import FileUploadRoundedIcon from "@mui/icons-material/FileUploadRounded";
import { BASE_URL, TOKEN_KEY } from "../constants";
import axios from "axios";
import { message } from "antd";
import { CircularProgress } from "@mui/material";

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const MainContainer = styled.div`
  background-color: #27272a;
  height: 100%;
  min-height: 100vh;
`;

const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const ImageContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  justify-content: center;
`;

const GeneratedImage = styled.img`
  max-width: 100%;
  height: auto;
  max-height: 512px;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  transition: transform 0.2s;
  
  &:hover {
    transform: scale(1.02);
  }
`;

export default function Landing() {
  const [index, setIndex] = useState(-1);
  const [inputValue, setInputValue] = useState(""); // State to store the input value
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState();
  const [slicedPhotos, setSlicedPhotos] = useState();

  const openai = new OpenAI({
    apiKey: process.env.REACT_APP_OPENAI_KEY,
    dangerouslyAllowBrowser: true,
  });

  useEffect(() => {
    if (Boolean(generatedImageUrl)) {
      setSlicedPhotos([
        {
          src: generatedImageUrl,
          width: 512,
          height: 512,
        },
      ]);
      return;
    }
  }, [generatedImageUrl]);

  const createImage = async () => {
    try {
      setIsGeneratingImage(true);

      console.log("=== IMAGE GENERATION START ===");
      console.log("Prompt:", inputValue);
      console.log("API Key exists:", !!process.env.REACT_APP_OPENAI_KEY);
      
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: inputValue,
        n: 1,
        size: "1024x1024",
      });

      console.log("=== IMAGE GENERATION SUCCESS ===");
      console.log("Response:", response);
      console.log("Response data:", response.data);
      
      if (response.data && response.data[0] && response.data[0].url) {
        const image_url = response.data[0].url;
        console.log("Image URL:", image_url);
        setGeneratedImageUrl(image_url);
      } else {
        console.error("Unexpected response format:", response);
        message.error("Image generated but URL not found in response.");
      }
    } catch (err) {
      console.error("=== IMAGE GENERATION ERROR ===");
      console.error("Error object:", err);
      console.error("Error message:", err.message);
      console.error("Error status:", err.status);
      console.error("Error response:", err.response);
      
      if (err.response) {
        // OpenAI API error response
        const status = err.response.status;
        const errorData = err.response.data;
        console.error("API Error Status:", status);
        console.error("API Error Data:", errorData);
        
        let errorMessage = "Something went wrong with AI generated image. Please try again.";
        
        if (status === 500) {
          errorMessage = "OpenAI server error. Please try again in a moment.";
        } else if (status === 401) {
          errorMessage = "Invalid API key. Please check your OpenAI API key.";
        } else if (status === 429) {
          errorMessage = "Rate limit exceeded. Please wait a moment before trying again.";
        } else if (errorData?.error?.message) {
          errorMessage = errorData.error.message;
        }
        
        message.error(errorMessage);
      } else if (err.request) {
        console.error("No response received from OpenAI API");
        message.error("Network error. Please check your internet connection.");
      } else {
        console.error("Error setting up request:", err.message);
        message.error(`Error: ${err.message}`);
      }
    } finally {
      setIsGeneratingImage(false);
      console.log("=== IMAGE GENERATION END ===");
    }
  };

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleUploadImage = async () => {
    fetch(generatedImageUrl.replace(/https:\/\/[^\/]+/, "/api"))
      .then((response) => response.blob())
      .then((blob) => {
        let formData = new FormData();
        formData.append("message", "AI generated image");
        // Create a file from the blob
        const file = new File([blob], `upload.jpg`, {
          type: `image/jpg`,
        });
        formData.append("media_file", file);

        const opt = {
          method: "POST",
          url: `${BASE_URL}/upload`,
          headers: {
            Authorization: `Bearer ${localStorage.getItem(TOKEN_KEY)}`,
          },
          data: formData,
        };

        axios(opt)
          .then((res) => {
            if (res.status === 200) {
              console.log("success!!!");
              message.success("The image/video is uploaded!");
            }
          })
          .catch((err) => {
            console.log("Upload image/video failed: ", err.message);
            message.error("Failed to upload image/video!");
          })
          .finally(() => {
            setIndex(-1); // close the lightbox
          });
      });
  };

  return (
    <MainContainer>
      {isGeneratingImage && (
        <Overlay>
          <CircularProgress color="info" size={80} />
        </Overlay>
      )}

      <HeaderContainer>
        <Typography
          variant="h1"
          fontSize="5.2rem"
          marginTop="128px"
          noWrap
          component="div"
          sx={{
            fontFamily: "Roboto",
            color: "white",
            textDecoration: "none",
          }}
        >
          Social AI
        </Typography>
        <Typography
          variant="h5"
          fontSize="1.2rem"
          component="div"
          sx={{
            mr: 2,
            fontFamily: "Roboto",
            color: "white",
            textDecoration: "none",
            margin: "0 20px",
            textAlign: "center",
          }}
        >
          Unleash Creativity, Share Memories—Where AI Meets Your Imagination!
        </Typography>

        <Paper
          component="form"
          sx={{
            p: "2px 4px",
            display: "flex",
            alignItems: "center",
            width: "80%",
            maxWidth: "600px",
            borderRadius: "10px",
            marginTop: "32px",
            marginBottom: "64px",
          }}
        >
          <InputBase
            multiline
            sx={{ ml: 1, flex: 1 }}
            placeholder="Enter a detailed description of the photo you want to create..."
            inputProps={{ "aria-label": "search" }}
            value={inputValue}
            onChange={handleInputChange}
          />
          <IconButton
            type="button"
            sx={{ p: "10px" }}
            aria-label="search"
            onClick={() => {
              createImage();
            }}
          >
            <ArrowForwardIcon />
          </IconButton>
        </Paper>
      </HeaderContainer>
      {generatedImageUrl && (
        <ImageContainer>
          <GeneratedImage
            src={generatedImageUrl}
            alt="AI Generated Image"
            onClick={() => setIndex(0)}
            onError={(e) => {
              console.error("Image load error:", e);
              console.error("Failed to load image URL:", generatedImageUrl);
              message.error("Failed to load generated image. The image URL may have expired.");
              setGeneratedImageUrl(null);
            }}
          />
        </ImageContainer>
      )}
      <Lightbox
        slides={slicedPhotos}
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        toolbar={{
          buttons: [
            <IconButton
              key="upload"
              type="button"
              sx={{ p: "10px" }}
              aria-label="search"
              onClick={handleUploadImage}
            >
              <FileUploadRoundedIcon sx={{ color: "#CCCCCC" }} />
            </IconButton>,
          ],
        }}
        // enable optional lightbox plugins
        plugins={[Fullscreen, Slideshow, Thumbnails, Zoom]}
      />
    </MainContainer>
  );
}
