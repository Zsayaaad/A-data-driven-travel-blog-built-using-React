import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// const nums = [1, 2, 3, 4, 5];

// const squaredNums = nums.map((num) => num * num);
// console.log(squaredNums);

// const names = ["alice", "bob", "charlie", "danielle"];
// // -->        ["Alice", "Bob", "Charlie", "Danielle"]
// // Your code here
// const capitalized = names.map((name) => name[0].toUpperCase() + name.slice(1));
// console.log(capitalized);

// /*
// Challenge 3:
// Given an array of strings, return an array of strings that wraps each
// of the original strings in an HTML-like <p></p> tag.

// E.g. given: ["Bulbasaur", "Charmander", "Squirtle"]
// return: ["<p>Bulbasaur</p>", "<p>Charmander</p>", "<p>Squirtle</p>"]
// */

// const pokemon = ["Bulbasaur", "Charmander", "Squirtle"];
// // -->          ["<p>Bulbasaur</p>", "<p>Charmander</p>", "<p>Squirtle</p>"]
// // Your code here

// const htmlElements = pokemon.map((item) => `<p>${item}</p>`);
// console.log(htmlElements);
