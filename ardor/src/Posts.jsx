import React, { useEffect, useState } from "react";

function Posts({ isMessagesOpen }) {
  // 🔴 HIDE POSTS WHEN MESSAGES OPEN
  if (isMessagesOpen) return null;

  const [posts, setPosts] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [liked, setLiked] = useState({});

  useEffect(() => {
    fetch("http://localhost:3001/posts")
      .then(res => res.json())
      .then(setPosts);

    fetch("http://localhost:3001/profiles")
      .then(res => res.json())
      .then(setProfiles);
  }, []);

  const mergedPosts = posts.map(post => ({
    ...post,
    user: profiles.find(p => String(p.id) === String(post.userId))
  }));

  return (
    <div style={{ flex: 1 }}>
      {mergedPosts.map(item => (
        <div
          key={item.id}
          style={{
            background: "#fff",
            border: "1px solid #dbdbdb",
            margin: "20px auto",
            maxWidth: "470px",
            borderRadius: "8px"
          }}
        >
          {/* HEADER */}
          <div style={{ display: "flex", gap: "10px", padding: "10px" }}>
            <img
              src={item.user?.profile_pic}
              alt=""
              width="32"
              height="32"
              style={{ borderRadius: "50%" }}
            />
            <b>{item.user?.username}</b>
          </div>

          {/* IMAGE */}
          <img
            src={item.image}
            alt=""
            style={{ width: "100%", height: "300px", objectFit: "cover" }}
          />

          {/* ACTIONS */}
          <div style={{ padding: "10px" }}>
            <i
              className={liked[item.id] ? "bi bi-heart-fill" : "bi bi-heart"}
              style={{
                cursor: "pointer",
                fontSize: "20px",
                color: liked[item.id] ? "red" : "black"
              }}
              onClick={() =>
                setLiked(prev => ({ ...prev, [item.id]: !prev[item.id] }))
              }
            ></i>

            <p style={{ marginTop: "10px" }}>
              <b>{item.user?.username}</b> {item.caption}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Posts;
