import React, { useState } from "react";
import { CalculatorLogic } from "./CalculatorLogic";
import "./App.css";

function App() {
  const [calculator, setCalculator] = useState(new CalculatorLogic());

  const updateCalculator = (action) => {
    const newCalculator = new CalculatorLogic(calculator.previousOperand, calculator.currentOperand, calculator.operation);
    action(newCalculator);
    setCalculator(newCalculator);
  };

  const handleNumberClick = (number) => {
    updateCalculator((calc) => calc.appendNumber(number));
  };

  const handleOperatorClick = (operator) => {
    updateCalculator((calc) => calc.chooseOperation(operator));
  };
  const handleEqualClick = () => {
    updateCalculator((calc) => calc.compute());
  };

  const handleClearClick = () => {
    setCalculator(new CalculatorLogic());
  };

  return (
    <div className="calculator">
      <div className="display">
        {calculator.previousOperand} {calculator.operation}
      </div>
      <div className="display">{calculator.currentOperand}</div>
      <div className="buttons">
        <button onClick={() => handleNumberClick("7")}>7</button>
        <button onClick={() => handleNumberClick("8")}>8</button>
        <button onClick={() => handleNumberClick("9")}>9</button>
        <button onClick={() => handleOperatorClick("/")} className="operator">
          /
        </button>
        <button onClick={() => handleNumberClick("4")}>4</button>
        <button onClick={() => handleNumberClick("5")}>5</button>
        <button onClick={() => handleNumberClick("6")}>6</button>
        <button onClick={() => handleOperatorClick("*")} className="operator">
          *
        </button>
        <button onClick={() => handleNumberClick("1")}>1</button>
        <button onClick={() => handleNumberClick("2")}>2</button>
        <button onClick={() => handleNumberClick("3")}>3</button>
        <button onClick={() => handleOperatorClick("-")} className="operator">
          -
        </button>
        <button onClick={handleClearClick} className="operator">
          c
        </button>
        <button onClick={() => handleNumberClick("0")}>0</button>
        <button onClick={() => handleNumberClick(".")}>.</button>
        <button onClick={() => handleOperatorClick("+")} className="operator">
          +
        </button>
        <button onClick={handleEqualClick} id="equals">
          =
        </button>
      </div>
    </div>
  );
}
export default App;
