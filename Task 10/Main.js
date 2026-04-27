import React from "react";

function Main() {
  const style = {
    padding: "20px",
    textAlign: "center"
  };

  return (
    <div style={style}>
      <h1>Welcome to My Website</h1>
      <p>This is some static content displayed in the main section.</p>
      <p>React makes UI building simple and component-based.</p>
    </div>
  );
}

export default Main;