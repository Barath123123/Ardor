import React, { useState } from "react";

function Sidebar() {
  const [showSearch, setShowSearch] = useState(false);
  const [showExplore, setShowExplore] = useState(false);
  const [showReels, setShowReels] = useState(false);
  const [currentReel, setCurrentReel] = useState(0);
  const [showMessages, setShowMessages] = useState(false);
  const [selectedUser, setSelectedUser] = useState("Alice");
  const [conversations, setConversations] = useState({
    Alice: [{ sender: "Alice", text: "Hi there!" }],
    Bob: [{ sender: "Bob", text: "Hello!" }],
    Charlie: [{ sender: "Charlie", text: "Hey!" }]
  });
  const [inputMessage, setInputMessage] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [postFile, setPostFile] = useState(null);
  const [caption, setCaption] = useState("");
  const [showProfilePopup, setShowProfilePopup] = useState(false);

  const users = ["Alice", "Bob", "Charlie"];
  const responses = [
    "That's interesting!", "I totally agree.", "Can you tell me more?",
    "Wow, really?", "Haha, that's funny!", "I see what you mean.",
    "Exactly!", "Hmm, I'm not sure about that.", "Absolutely!", "Thanks for sharing!"
  ];
  const reelsVideos = [
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
  ];

  // --- Functions ---
  const goHome = () => window.location.reload();

  const sendMessage = () => {
    if (!inputMessage.trim()) return;
    const newConvo = [...conversations[selectedUser], { sender: "You", text: inputMessage }];
    setConversations({ ...conversations, [selectedUser]: newConvo });
    setInputMessage("");
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    setTimeout(() => {
      setConversations(prev => ({
        ...prev,
        [selectedUser]: [...prev[selectedUser], { sender: selectedUser, text: randomResponse }]
      }));
    }, Math.floor(Math.random() * 2000) + 1000);
  };

  const nextReel = () => setCurrentReel(prev => (prev < reelsVideos.length - 1 ? prev + 1 : prev));
  const prevReel = () => setCurrentReel(prev => (prev > 0 ? prev - 1 : prev));

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setPostFile(URL.createObjectURL(file));
  };

  const createPost = () => {
    if (!postFile) return alert("Select a photo/video first!");
    alert(`Post created!\nCaption: ${caption}`);
    setPostFile(null);
    setCaption("");
    setShowCreate(false);
  };

  const logout = () => alert("Logged out successfully!");
  const switchAccount = () => alert("Switch account clicked!");

  return (
    <>
      {/* Sidebar */}
      <div style={{ padding: "20px" }}>
        <h2>Ardor</h2>
        <p style={{ cursor: "pointer", fontWeight: "600" }} onClick={goHome}>🏠 Home</p>
        <p style={{ cursor: "pointer" }} onClick={() => setShowSearch(true)}>🔍 Search</p>
        <p style={{ cursor: "pointer" }} onClick={() => setShowExplore(true)}>🧭 Explore</p>
        <p style={{ cursor: "pointer" }} onClick={() => setShowReels(true)}>🎬 Reels</p>
        <p style={{ cursor: "pointer" }} onClick={() => setShowMessages(true)}>💬 Messages</p>
        <p style={{ cursor: "pointer" }} onClick={() => setShowCreate(true)}>➕ Create</p>
        <p style={{ cursor: "pointer" }} onClick={() => setShowProfilePopup(true)}>👤 Profile</p>
      </div>

      {/* --- PROFILE POPUP --- */}
      {showProfilePopup && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex",
          justifyContent: "center", alignItems: "center"
        }} onClick={() => setShowProfilePopup(false)}>
          <div style={{
            background: "#fff", width: "300px", borderRadius: "12px", padding: "20px",
            display: "flex", flexDirection: "column", alignItems: "center"
          }} onClick={e => e.stopPropagation()}>
            <h4>Profile</h4>
            <img src="https://via.placeholder.com/80" alt="Profile" style={{ borderRadius: "50%", margin: "10px 0" }} />
            <p>Username: JohnDoe</p>
            <button onClick={switchAccount} style={{ width: "100%", padding: "10px", marginTop: "10px", borderRadius: "8px", background: "#eee", border: "none", cursor: "pointer" }}>Login Another Account</button>
            <button onClick={logout} style={{ width: "100%", padding: "10px", marginTop: "10px", borderRadius: "8px", background: "#f44336", color: "#fff", border: "none", cursor: "pointer" }}>Log Out</button>
          </div>
        </div>
      )}

      {/* --- SEARCH --- */}
      {showSearch && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          background: "rgba(0,0,0,0.3)", zIndex: 1000, display: "flex",
          justifyContent: "center", alignItems: "center"
        }} onClick={() => setShowSearch(false)}>
          <div style={{ background: "#fff", width: "400px", padding: "20px", borderRadius: "12px" }} onClick={(e) => e.stopPropagation()}>
            <h4>Search</h4>
            <input type="text" placeholder="Search users..." style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }} />
            <span style={{ cursor: "pointer", fontSize: "20px", position: "absolute", top: 10, right: 20 }} onClick={() => setShowSearch(false)}>✖</span>
          </div>
        </div>
      )}

      {/* --- EXPLORE --- */}
      {showExplore && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          background: "rgba(0,0,0,0.3)", zIndex: 1000, display: "flex",
          justifyContent: "center", alignItems: "center"
        }} onClick={() => setShowExplore(false)}>
          <div style={{ background: "#fff", width: "400px", padding: "20px", borderRadius: "12px" }} onClick={(e) => e.stopPropagation()}>
            <h4>Explore</h4>
            <p>Here you can show Explore content!</p>
            <span style={{ cursor: "pointer", fontSize: "20px", position: "absolute", top: 10, right: 20 }} onClick={() => setShowExplore(false)}>✖</span>
          </div>
        </div>
      )}

      {/* --- REELS --- */}
      {showReels && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          background: "rgba(0,0,0,0.9)", zIndex: 1000, display: "flex",
          justifyContent: "center", alignItems: "center", padding: "20px"
        }} onClick={() => setShowReels(false)}>
          <div style={{
            background: "#000", width: "400px", height: "80%", borderRadius: "12px",
            color: "#fff", position: "relative", display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center"
          }} onClick={(e) => e.stopPropagation()}>
            <h4 style={{ position: "absolute", top: 10, left: 20 }}>Reels</h4>
            <span style={{ position: "absolute", top: 10, right: 20, cursor: "pointer", fontSize: "20px" }} onClick={() => setShowReels(false)}>✖</span>
            <video key={currentReel} width="100%" height="70%" controls autoPlay loop muted style={{ borderRadius: "12px" }}>
              <source src={reelsVideos[currentReel]} type="video/mp4" />
              Your browser does not support HTML video.
            </video>
            <div style={{ marginTop: "20px", display: "flex", justifyContent: "space-between", width: "100%" }}>
              <button onClick={prevReel} style={{ padding: "10px 20px" }}>⬆️ Prev</button>
              <button onClick={nextReel} style={{ padding: "10px 20px" }}>⬇️ Next</button>
            </div>
            <p style={{ marginTop: "10px" }}>{currentReel + 1} / {reelsVideos.length}</p>
          </div>
        </div>
      )}

      {/* --- MESSAGES --- */}
      {showMessages && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex",
          justifyContent: "center", alignItems: "center"
        }} onClick={() => setShowMessages(false)}>
          <div style={{ background: "#fff", width: "400px", height: "500px", borderRadius: "12px", padding: "10px", display: "flex", flexDirection: "column" }}
               onClick={(e) => e.stopPropagation()}>
            <h4>Messages</h4>
            <div style={{ display: "flex", gap: "10px", margin: "10px 0" }}>
              {users.map(user => (
                <button
                  key={user}
                  onClick={() => setSelectedUser(user)}
                  style={{
                    padding: "5px 10px",
                    background: selectedUser === user ? "#007bff" : "#ccc",
                    color: selectedUser === user ? "#fff" : "#000",
                    borderRadius: "8px",
                    border: "none",
                    cursor: "pointer"
                  }}
                >{user}</button>
              ))}
            </div>
            <div style={{ flex: 1, overflowY: "auto", border: "1px solid #ccc", borderRadius: "8px", padding: "10px", marginBottom: "10px" }}>
              {conversations[selectedUser].map((msg, index) => (
                <div key={index} style={{ textAlign: msg.sender === "You" ? "right" : "left", margin: "5px 0" }}>
                  <span style={{
                    display: "inline-block",
                    padding: "8px 12px",
                    borderRadius: "15px",
                    background: msg.sender === "You" ? "#007bff" : "#eee",
                    color: msg.sender === "You" ? "#fff" : "#000"
                  }}>{msg.text}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <input type="text" value={inputMessage} onChange={(e) => setInputMessage(e.target.value)} placeholder="Type a message..." style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }} onKeyPress={(e) => e.key === "Enter" && sendMessage()} />
              <button onClick={sendMessage} style={{ padding: "10px 15px" }}>Send</button>
            </div>
          </div>
        </div>
      )}

      {/* --- CREATE POST --- */}
      {showCreate && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex",
          justifyContent: "center", alignItems: "center"
        }} onClick={() => setShowCreate(false)}>
          <div style={{ background: "#fff", width: "400px", borderRadius: "12px", padding: "20px" }} onClick={(e) => e.stopPropagation()}>
            <h4>Create Post</h4>
            <input type="file" accept="image/*,video/*" onChange={handleFileChange} style={{ marginTop: "10px" }} />
            {postFile && (
              <div style={{ marginTop: "10px" }}>
                {postFile.endsWith(".mp4") ? (
                  <video src={postFile} controls width="100%" style={{ borderRadius: "12px" }} />
                ) : (
                  <img src={postFile} alt="preview" width="100%" style={{ borderRadius: "12px" }} />
                )}
              </div>
            )}
            <textarea placeholder="Write a caption..." value={caption} onChange={(e) => setCaption(e.target.value)} style={{ width: "100%", marginTop: "10px", borderRadius: "8px", padding: "8px", resize: "none" }} />
            <button onClick={createPost} style={{ marginTop: "10px", width: "100%", padding: "10px", background: "#007bff", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer" }}>Post</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
