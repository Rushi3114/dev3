import React from "react";

function App() {

  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Hello, React!</h1>
      <p>This is a basic React app.</p>

      <button onClick={handleClick}>
        Click Me
      </button>
    </div>
  );
}

export default App;