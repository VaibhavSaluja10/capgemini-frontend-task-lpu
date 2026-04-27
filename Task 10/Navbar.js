import React from "react";

function Navbar() {
  const style = {
    backgroundColor: "#333",
    color: "white",
    padding: "15px",
    display: "flex",
    justifyContent: "space-around"
  };

  return (
    <div style={style}>
      <h3>MyApp</h3>
      <div>
        <span style={{ margin: "10px" }}>Home</span>
        <span style={{ margin: "10px" }}>About</span>
        <span style={{ margin: "10px" }}>Contact</span>
      </div>
    </div>
  );
}

export default Navbar;