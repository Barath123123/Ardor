import React, { useEffect, useState } from "react";

function Suggestion() {
  const [users, setUsers] = useState([]);
  const [followStatus, setFollowStatus] = useState({}); // track follow/unfollow

  useEffect(() => {
    fetch("http://localhost:3001/profiles")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const toggleFollow = (userId) => {
    setFollowStatus((prev) => {
      const current = prev[userId] || "Follow";
      let nextStatus;
      if (current === "Follow") nextStatus = "Following";
      else if (current === "Following") nextStatus = "Unfollow";
      else nextStatus = "Follow";
      return { ...prev, [userId]: nextStatus };
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h6 style={{ color: "gray" }}>Suggestions for you</h6>

      {users.map((user) => (
        <div
          key={user.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "10px",
          }}
        >
          <div style={{ display: "flex", gap: "10px" }}>
            <img
              src={user.profile_pic}
              alt=""
              style={{ width: "32px", height: "32px", borderRadius: "50%" }}
            />
            <span style={{ fontSize: "14px" }}>{user.username}</span>
          </div>
          <span
            style={{
              color:
                followStatus[user.id] === "Following"
                  ? "#000"
                  : followStatus[user.id] === "Unfollow"
                  ? "red"
                  : "#0095f6",
              fontSize: "13px",
              cursor: "pointer",
              fontWeight:
                followStatus[user.id] === "Following" ? "600" : "400",
            }}
            onClick={() => toggleFollow(user.id)}
          >
            {followStatus[user.id] || "Follow"}
          </span>
        </div>
      ))}
    </div>
  );
}

export default Suggestion;
