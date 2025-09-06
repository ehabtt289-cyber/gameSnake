// food.js
import { onSnake, expandSnake } from "./snake.js";

const EXPANSION_RATE = 1;
let food = getRandomFoodPosition(); // مكان أولي عشوائي

export function update() {
  if (onSnake(food)) {
    expandSnake(EXPANSION_RATE);
    food = getRandomFoodPosition();
  }
}

export function draw(gameBoard) {
  const foodElement = document.createElement("div");
  foodElement.style.gridRowStart = food.y;
  foodElement.style.gridColumnStart = food.x;
  foodElement.classList.add("food");
  gameBoard.appendChild(foodElement);
}

function getRandomFoodPosition() {
  let newFoodPosition;
  do {
    newFoodPosition = randomGridPosition();
  } while (onSnake(newFoodPosition));
  return newFoodPosition;
}

function randomGridPosition() {
  return {
    x: Math.floor(Math.random() * 21) + 1, // لأن الشبكة 21x21
    y: Math.floor(Math.random() * 21) + 1,
  };
}
