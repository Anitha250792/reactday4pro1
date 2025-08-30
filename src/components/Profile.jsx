import React from "react";

// Profile component with destructuring and default props
const Profile = ({ name = "John Doe", age = 25, city = "Unknown" }) => {
  return (
    <div style={styles.card}>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>City: {city}</p>
    </div>
  );
};

// Inline styling for the card
const styles = {
  card: {
    width: "250px",
    padding: "20px",
    margin: "20px auto",
    border: "1px solid #ccc",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "2px 2px 12px #aaa",
  },
};

export default Profile;
