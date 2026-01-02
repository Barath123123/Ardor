import React from "react";
import Sidebar from "./Sidebar";
import Feed from "./Feed";
import Suggestion from "./Suggestion";

function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      {/* LEFT SIDEBAR */}
      <div
        style={{
          width: "240px",
          position: "fixed",
          left: 0,
          top: 0,
          height: "100vh",
        }}
      >
        <Sidebar />
      </div>

      {/* CENTER FEED */}
      <div
        style={{
          marginLeft: "240px",
          marginRight: "320px",
          width: "470px",
          paddingTop: "20px",
        }}
      >
        <Feed />
      </div>

      {/* RIGHT SUGGESTIONS */}
      <div
        style={{
          width: "320px",
          position: "fixed",
          right: 0,
          top: 0,
          height: "100vh",
        }}
      >
        <Suggestion />
      </div>
    </div>
  );
}

export default App;
