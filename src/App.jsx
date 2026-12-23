import "./App.css";

import { useState } from "react";
import Feedbacks from "./Components/Feedbacks/Feedbacks";
import Statistics from "./Components/Statistics/Statistics";

function App() {

  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const choices = ["good", "neutral", "bad"]

  const handleMood = (evt) => {
    if (evt.target.dataset.mood === "good") {
      console.log("good");
      
      setGood((prev) => prev+1)
    }
    if (evt.target.dataset.mood === "neutral") {
      setNeutral((prev) => prev+1)
    }
    if (evt.target.dataset.mood === "bad") {
      setBad((prev) => prev+1)
    }
  }

  const countTotalFeedback = () => {
     return good + neutral + bad 
  }

  const countPositiveFeedbackPercentage = () => {
      return countTotalFeedback() > 0? Math.floor((good / countTotalFeedback())*100) : 0
  }

  return (
    <>
      <Feedbacks mood={choices} onMood={handleMood} />
      { good || neutral || bad ? 
      <Statistics good={good} neutral={neutral} bad={bad} total={countTotalFeedback} positivePercentage={countPositiveFeedbackPercentage} /> : 
      <h1>Ще немає відгуків</h1>}
      

    </>
  );
}

export default App;
