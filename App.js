// src/App.js
import React from "react";
import { Card, Container } from "react-bootstrap";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

// Set your name here
const firstName = "Brian"; // Change to "" to test fallback behavior

function App() {
  return (
    <Container className="my-5">
      <Card style={{ width: "22rem", margin: "0 auto", padding: "1rem", boxShadow: "0 0 10px #ccc" }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="text-center mt-4">
        <h5>Hello, {firstName ? firstName : "there"}!</h5>
        {firstName && (
          <img
            src="https://via.placeholder.com/100.png?text=👋"
            alt="Hello"
            style={{ marginTop: "10px" }}
          />
        )}
      </div>
    </Container>
  );
}

export default App;
