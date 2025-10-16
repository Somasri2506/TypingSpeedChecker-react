import React, { useState, useEffect, useRef, useMemo } from 'react';
import './TypingTest.css';

const TypingTest = () => {
  // Use state to manage the core data of our component
  const [testText] = useState("Practice makes a man perfect");
  const [inputText, setInputText] = useState("");
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(0);

  // useRef to create a reference to the input element
  const inputRef = useRef(null);

  // useMemo to calculate correct characters only when dependencies change
  const correctChars = useMemo(() => {
    let correctCount = 0;
    for (let i = 0; i < inputText.length; i++) {
      if (inputText[i] === testText[i]) {
        correctCount++;
      }
    }
    return correctCount;
  }, [inputText, testText]);

  // useEffect for managing the timer
  useEffect(() => {
    let interval = null;
    if (isRunning) {
      // Start the timer
      interval = setInterval(() => {
        setTimer(prevTimer => prevTimer + 1);
      }, 1000);
    } else if (!isRunning && timer !== 0) {
      // Clear the timer
      clearInterval(interval);
    }
    // Cleanup function to clear the interval when the component unmounts
    return () => clearInterval(interval);
  }, [isRunning, timer]);

  // useEffect to calculate WPM and Accuracy
  useEffect(() => {
    const wordsTyped = inputText.split(' ').filter(word => word !== '').length;
    const minutes = timer / 60;
    if (minutes > 0) {
      // Calculate WPM based on a common formula
      const calculatedWpm = Math.round(wordsTyped / minutes);
      setWpm(calculatedWpm);
    }

    if (inputText.length > 0) {
      // Calculate accuracy
      const calculatedAccuracy = Math.round((correctChars / inputText.length) * 100);
      setAccuracy(calculatedAccuracy);
    } else {
      setAccuracy(0);
    }
    
    // Check if the user has finished typing
    if (inputText === testText) {
      setIsRunning(false); // Stop the timer
      inputRef.current.disabled = true; // Disable the input field
    }
  }, [inputText, timer, correctChars, testText]);

  // Event handler for input changes
  const handleInputChange = (e) => {
    const value = e.target.value;
    if (!isRunning && value.length > 0) {
      setIsRunning(true);
    }
    setInputText(value);
  };
  
  // Renders the component's UI
  return (
    <div className="typing-container">
      <h1>Typing Speed Test</h1>
      <div className="text-to-type">
        {testText.split('').map((char, index) => {
          let color = 'gray'; // Default color
          if (index < inputText.length) {
            // Change color based on correctness
            color = inputText[index] === char ? 'green' : 'red';
          }
          return <span key={index} >{char}</span>;
        })}
      </div>
      <input
        ref={inputRef}
        type="text"
        className="input-bar"
        value={inputText}
        onChange={handleInputChange}
        placeholder="Start typing here..."
      />
      <div className="stats-container">
        <p>Time: <span>{timer}s</span></p>
        <p>WPM: <span>{wpm}</span></p>
        <p>Accuracy: <span>{accuracy}%</span></p>
      </div>
      <button className="reset-button" onClick={() => window.location.reload()}>Restart</button>
    </div>
  );
};

export default TypingTest;