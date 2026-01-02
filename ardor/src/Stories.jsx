import React, { useEffect, useState } from "react";

function Stories() {
  const [stories, setStories] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const data = [
      { id: 1, username: "Alice", profile_pic: "https://i.pravatar.cc/150?img=1", video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
      { id: 2, username: "Bob", profile_pic: "https://i.pravatar.cc/150?img=2", video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
      { id: 3, username: "Charlie", profile_pic: "https://i.pravatar.cc/150?img=3", video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
      { id: 4, username: "David", profile_pic: "https://i.pravatar.cc/150?img=4", video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
      { id: 5, username: "Eva", profile_pic: "https://i.pravatar.cc/150?img=5", video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
      { id: 6, username: "Frank", profile_pic: "https://i.pravatar.cc/150?img=6", video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
      { id: 7, username: "Grace", profile_pic: "https://i.pravatar.cc/150?img=7", video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
      { id: 8, username: "Hannah", profile_pic: "https://i.pravatar.cc/150?img=8", video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4" },
      { id: 9, username: "Ian", profile_pic: "https://i.pravatar.cc/150?img=9", video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4" },
      { id: 10, username: "Jane", profile_pic: "https://i.pravatar.cc/150?img=10", video_url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" },
    ];
    setStories(data);
  }, []);

  const openStory = (index) => setActiveIndex(index);
  const closeStory = () => setActiveIndex(null);

  const prevStory = () => setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev));
  const nextStory = () => setActiveIndex((prev) => (prev < stories.length - 1 ? prev + 1 : prev));

  return (
    <>
      {/* Stories Row */}
      <div style={{ display: "flex", gap: "14px", padding: "10px 0", overflowX: "auto", border: "1px solid #ddd", background: "#fff" }}>
        {stories.map((story, index) => (
          <div key={story.id} style={{ textAlign: "center", cursor: "pointer" }}>
            <img
              src={story.profile_pic}
              alt={story.username}
              style={{ width: "56px", height: "56px", borderRadius: "50%", border: "2px solid #ff3040", padding: "2px", objectFit: "cover" }}
              onClick={() => openStory(index)}
            />
            <p style={{ fontSize: "12px", width: "70px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{story.username}</p>
          </div>
        ))}
      </div>

      {/* Story Modal */}
      {activeIndex !== null && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.9)",
            zIndex: 1000,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
          onClick={closeStory}
        >
          {/* Close Button */}
          <div style={{ width: "400px", display: "flex", justifyContent: "flex-end", marginBottom: "10px" }}>
            <span
              style={{ fontSize: "28px", cursor: "pointer", color: "#fff" }}
              onClick={(e) => { e.stopPropagation(); closeStory(); }}
            >
              ✖
            </span>
          </div>

          <div style={{ position: "relative", width: "400px", height: "80%" }} onClick={(e) => e.stopPropagation()}>
            {/* Previous Arrow */}
            {activeIndex > 0 && (
              <span
                style={{ position: "absolute", left: "-40px", top: "50%", transform: "translateY(-50%)", fontSize: "32px", cursor: "pointer", color: "#fff", userSelect: "none" }}
                onClick={prevStory}
              >
                ⬅️
              </span>
            )}

            {/* Next Arrow */}
            {activeIndex < stories.length - 1 && (
              <span
                style={{ position: "absolute", right: "-40px", top: "50%", transform: "translateY(-50%)", fontSize: "32px", cursor: "pointer", color: "#fff", userSelect: "none" }}
                onClick={nextStory}
              >
                ➡️
              </span>
            )}

            {/* Video */}
            <video
              key={stories[activeIndex].id}
              src={stories[activeIndex].video_url}
              controls
              autoPlay
              style={{ width: "100%", height: "100%", borderRadius: "12px", objectFit: "cover" }}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default Stories;
