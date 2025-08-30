import React from "react";
import Profile from "./components/Profile";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Profile Card</h1>
      {/* Using default props */}
      <Profile />

      {/* Passing custom props */}
      <Profile name="Ani" age={28} city="Bangalore" />
    </div>
  );
}

export default App;
