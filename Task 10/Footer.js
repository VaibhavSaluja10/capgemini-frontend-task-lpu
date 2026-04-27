import React from "react";

function Footer() {
  const style = {
    backgroundColor: "#333",
    color: "white",
    padding: "10px",
    textAlign: "center",
    position: "fixed",
    bottom: "0",
    width: "100%"
  };

  return (
    <div style={style}>
      <p>© 2026 MyApp. All rights reserved.</p>
    </div>
  );
}

export default Footer;