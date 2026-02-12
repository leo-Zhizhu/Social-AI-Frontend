import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Button, message } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import axios from "axios";
import { BASE_URL, TOKEN_KEY } from "../constants";
import Lightbox from "yet-another-react-lightbox";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";

const captionStyle = {
  backgroundColor: "rgba(0, 0, 0, 0.6)",
  maxHeight: "240px",
  overflow: "hidden",
  position: "absolute",
  bottom: "0",
  width: "100%",
  color: "white",
  padding: "2px",
  fontSize: "90%",
};

const wrapperStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "15px",
  width: "100%",
  padding: "10px",
};

const imageContainerStyle = {
  width: "250px",
  height: "250px",
  flexShrink: 0,
  position: "relative",
  cursor: "pointer",
  overflow: "hidden",
  border: "1px solid #ddd",
  borderRadius: "4px",
};

const imageStyle = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

function PhotoGallery(props) {
  const [images, setImages] = useState(props.images);
  const [index, setIndex] = useState(-1);

  // Format images for lightbox (simple format)
  const lightboxSlides = images.map((image) => ({
    src: image.src,
    width: image.thumbnailWidth || 250,
    height: image.thumbnailHeight || 250,
  }));

  const onDeleteImage = (postId) => {
    if (window.confirm(`Are you sure you want to delete this image?`)) {
      const newImageArr = images.filter((img) => img.postId !== postId);
      const opt = {
        method: "DELETE",
        url: `${BASE_URL}/post/${postId}`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem(TOKEN_KEY)}`,
        },
      };

      axios(opt)
        .then((res) => {
          // case1: success
          if (res.status === 200) {
            // step1: set state
            setImages(newImageArr);
          }
        })
        .catch((err) => {
          // case2: fail
          const errorMsg = err.response?.data?.message || err.response?.data?.error || "Delete posts failed!";
          message.error(errorMsg);
          console.error("Delete posts failed: ", err.message);
        });
    }
  };

  useEffect(() => {
    setImages(props.images);
  }, [props.images]);

  const updateIndex = ({ index }) => {
    setIndex(index);
  };
  return (
    <div style={wrapperStyle}>
      {images.map((image, idx) => (
        <div
          key={image.postId}
          style={imageContainerStyle}
          onClick={() => setIndex(idx)}
          onMouseEnter={(e) => {
            const overlay = e.currentTarget.querySelector('.image-overlay');
            if (overlay) overlay.style.opacity = '1';
          }}
          onMouseLeave={(e) => {
            const overlay = e.currentTarget.querySelector('.image-overlay');
            if (overlay) overlay.style.opacity = '0';
          }}
        >
          <img
            src={image.thumbnail || image.src}
            alt={image.caption || ""}
            style={imageStyle}
          />
          <div
            className="image-overlay"
            style={{
              ...captionStyle,
              opacity: 0,
              transition: 'opacity 0.3s',
            }}
          >
            <div>{`${image.user}: ${image.caption}`}</div>
            <Button
              style={{ marginTop: "10px", marginLeft: "5px" }}
              type="primary"
              icon={<DeleteOutlined />}
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteImage(image.postId);
              }}
            >
              Delete Image
            </Button>
          </div>
        </div>
      ))}
      <Lightbox
        slides={lightboxSlides}
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        // enable optional lightbox plugins
        plugins={[Fullscreen, Slideshow, Thumbnails, Zoom]}
        on={{
          view: updateIndex,
        }}
        toolbar={{
          buttons: [
            <IconButton
              key="delete"
              type="button"
              sx={{ p: "10px" }}
              aria-label="delete the image"
              onClick={() => {
                onDeleteImage(images[index].postId);
              }}
            >
              <DeleteIcon sx={{ color: "#CCCCCC" }} />
            </IconButton>,
          ],
        }}
      />
    </div>
  );
}

PhotoGallery.propTypes = {
  images: PropTypes.arrayOf(
    PropTypes.shape({
      postId: PropTypes.string.isRequired,
      user: PropTypes.string.isRequired,
      caption: PropTypes.string.isRequired,
      src: PropTypes.string.isRequired,
      thumbnail: PropTypes.string.isRequired,
      thumbnailWidth: PropTypes.number.isRequired,
      thumbnailHeight: PropTypes.number.isRequired,
    })
  ).isRequired,
};

export default PhotoGallery;
