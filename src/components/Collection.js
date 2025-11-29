import React, { useState, useEffect, useRef, useCallback } from "react";
import { Tabs, message } from "antd";
import axios from "axios";

import SearchBar from "./SearchBar";
import { SEARCH_KEY, BASE_URL, TOKEN_KEY } from "../constants";
import PhotoGallery from "./PhotoGallery";
import CreatePostButton from "./CreatePostButton";

const { TabPane } = Tabs;

function Collection(props) {
  const [posts, setPosts] = useState([]);
  const [activeTab, setActiveTab] = useState("image");
  const [searchOption, setSearchOption] = useState({
    type: SEARCH_KEY.all,
    keyword: "",
  });

  // Use ref to always access the latest searchOption value
  const searchOptionRef = useRef(searchOption);
  
  useEffect(() => {
    searchOptionRef.current = searchOption;
  }, [searchOption]);

  const handleSearch = (option) => setSearchOption(option);

  const fetchPosts = useCallback((option) => {
    const { type, keyword } = option;
    let url = "";

    if (type === SEARCH_KEY.all) {
      url = `${BASE_URL}/search`;
    } else if (type === SEARCH_KEY.user) {
      url = `${BASE_URL}/search?user=${keyword}`;
    } else {
      url = `${BASE_URL}/search?keywords=${keyword}`;
    }

    const opt = {
      method: "GET",
      url: url,
      headers: {
        Authorization: `Bearer ${localStorage.getItem(TOKEN_KEY)}`,
      },
    };

    axios(opt)
      .then((res) => {
        if (res.status === 200) {
          setPosts(res.data);
        }
      })
      .catch((err) => {
        message.error("Fetch posts failed!");
        console.log("fetch posts failed: ", err.message);
      });
  }, []);

  useEffect(() => {
    fetchPosts(searchOption);
  }, [searchOption, fetchPosts]);

  const renderPosts = (type) => {
    if (!posts || posts.length === 0) {
      return <div>No data!</div>;
    }

    let filtered;

    if (type === "image") {
      filtered = posts.filter((post) => post.type === "image");
      if (!filtered || filtered.length === 0) {
        return <div>No images!</div>;
      }
      const imageArr = filtered.map((image) => {
        return {
          postId: image.id,
          src: image.url,
          user: image.user,
          caption: image.message,
          thumbnail: image.url,
          thumbnailWidth: 250,
          thumbnailHeight: 250,
        };
      });

      return <PhotoGallery images={imageArr} />;
    } else if (type === "video") {
      filtered = posts.filter((post) => post.type === "video");
      if (!filtered || filtered.length === 0) {
        return <div>No videos!</div>;
      }
      return (
        <div className="video-grid">
          {filtered.map((post) => (
            <div key={post.url} className="video-item">
              <video src={post.url} controls={true} className="video-fixed" />
            </div>
          ))}
        </div>
      );
    }
  };

  const showPost = useCallback((type) => {
    setActiveTab(type);
    // Refresh posts with current search state immediately after upload
    // Immediate fetch
    fetchPosts(searchOptionRef.current);
    // Also retry after a short delay in case backend needs time to process
    setTimeout(() => {
      fetchPosts(searchOptionRef.current);
    }, 1000);
  }, [fetchPosts]);

  const operations = <CreatePostButton onShowPost={showPost} />;


  return (
    <div className="home">
      <SearchBar handleSearch={handleSearch} />
      <div className="gallery-container">
        <Tabs
          onChange={(key) => setActiveTab(key)}
          defaultActiveKey="image"
          activeKey={activeTab}
          tabBarExtraContent={operations}
        >
          <TabPane tab="Images" key="image">
            {renderPosts("image")}
          </TabPane>
          <TabPane tab="Videos" key="video">
            {renderPosts("video")}
          </TabPane>
        </Tabs>
      </div>
    </div>
  );
}

export default Collection;

