import { useEffect, useState } from "react";
import Counter from "./Counter";
import "./App.css";

function App() {
  const [val, setVal] = useState(0);
  const handleIncrementButton = () => {
    setVal(val + 1)
  }
  const handleDecrementButton = () => {
    setVal(val - 1)
  }
  // useEffect(()=>{
  //   console.log("Effect is running");

  // },[]) - it only runs once when we start the webapp
  // useEffect(()=>{
  //   console.log("Effect is running");

  // },[val]) - It only runs when the value of val is changed 
  useEffect(() => {
    if (val < 0) {
      let timer = setTimeout(() => {
        setVal(0)
      }, 1000);

      // Cleanup function
      return () => {
        clearTimeout(timer);
      }
    };
  }) // thrid case of useEffect where no dependencies are passed
  return (
    <div className="App">
      <h1>Counter App</h1>
      <Counter val={val} handleIncrementButton={handleIncrementButton} handleDecrementButton={handleDecrementButton}></Counter>
    </div>
  );
}

export default App;