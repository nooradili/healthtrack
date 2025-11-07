// src/data/sampleData.js

const sampleData = {
  user: {
    id: 1,
    name: "Demo User",
    email: "demo@example.com",
  },
  activityLog: [
    { id: 1, type: "Running", duration: 30, calories: 200 },
    { id: 2, type: "Cycling", duration: 45, calories: 300 },
  ],
  mealLog: [
    { id: 1, meal: "Breakfast", calories: 400 },
    { id: 2, meal: "Lunch", calories: 600 },
  ],
  goals: [
    { id: 1, type: "Calories", target: 2000, current: 1500 },
    { id: 2, type: "Steps", target: 10000, current: 8200 },
  ],
}

export default sampleData
