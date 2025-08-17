import './App.css';
import React from 'react';
import { useState, useRef } from 'react';

function App() {
  const inputRef = React.useRef();
  const [result, setResult] = React.useState();
  const number = React.useRef(0);
  const [buttonInput, setButtonInput] = React.useState();
  
  function operationHandle(e) {
    e.preventDefault();
    if (result !== undefined) {
      switch(buttonInput){
        case "+":
          setResult(result + number.current);
          break;
        case "-":
          setResult(result - number.current);
          break;
        case "*":
          setResult(result * number.current);
          break;
        case "/":
          if (number.current === 0) {
            alert("Cannot divide by zero!");
          } else {
            setResult(result / number.current);
          }
          break;
        default:
          break;
      }
    } else {
       setResult(number.current);
    }
  }

  const inputHandle = (e) => {
    const value = parseInt(e.target.value);
    if(value >= 100){
      number.current = 99;
    } else if(value <= -100){
      number.current = -99;
    } else {
      number.current = value;
    }
  };

  function clearInput() {
    inputRef.current.value = "";
  }

  function clearResult() {
    setResult("");
  }

  function buttonVal(value){
    setButtonInput(value);
  }

  return (
    <div className='App'>
      <h1>Simple Calculator App</h1>
      <p>*note: the number must be between 99 and -99</p>
      <p className='result'>result: <span>{result}</span></p>
      <div className='input-box'>
        <form onSubmit={operationHandle}>
          <input type='number' ref={inputRef} onChange={inputHandle} placeholder='Enter a number' />
        </form>
      </div>
      <Buttons operation={buttonVal} setResult={() => setResult(number.current)} clearInput={clearInput} clearResult={clearResult}/>
    </div>
  );
}




function Buttons(props) {
  const [buttonInput, setButtonInput] = React.useState();
  const buttonOpreation = {
    "Add": "+",
    "Sub": "-",
    "Mul": "*",
    "Div": "/",
    "resetInput": "reset input",
    "resetResult": "reset result"
  }
  function buttonsHandle(e) {
    const value = buttonOpreation[e.target.value]
    setButtonInput(value);   
    props.operation(value);
    
    if (value !== "reset input" && value !== "reset result") {
      props.setResult();
      props.clearInput();
    }
    if (value === "reset input"){
      props.clearInput();
    }
    if (value === "reset result"){
      props.clearResult();
    }
  }

  return (
    <div className='Buttons'>
      <button onClick={buttonsHandle} value={"Add"} className='opreation-button'>Add</button>
      <button onClick={buttonsHandle} value={"Sub"} className='opreation-button'>Subtaction</button>
      <button onClick={buttonsHandle} value={"Mul"} className='opreation-button'>Multiply</button>
      <button onClick={buttonsHandle} value={"Div"} className='opreation-button'>Division</button>
      <button onClick={buttonsHandle} value={"resetInput"} className='reset-button'>Reset Input</button>
      <button onClick={buttonsHandle} value={"resetResult"} className='reset-button'>Reset Result</button>
    </div>
  );
}

export default App;
