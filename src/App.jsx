import { computeResult } from './utils/calculator.js'
import { useState } from 'react'
import './App.css'
import Display from './components/Display.jsx'
import Keypad from './components/Keypad.jsx'

function App() {

  const [value, setValue] = useState("0")
  const [history, setHistory] = useState("")
  const [previousValue, setPreviousValue] = useState(null)
  const [operator, setOperator] = useState(null)
  const [waitingForNewValue, setWaitingForNewValue] = useState(false)



  function handleButtonClick(button) {

    if (button === "C") {

      setValue("0")
      setHistory("")
      setPreviousValue(null)
      setOperator(null)
      setWaitingForNewValue(false)

    } else if (button === "DEL") {

      if (value.length === 1 || value === "Cannot divide by 0") {
        setValue("0")
      } else {
        setValue(value.slice(0, -1))
      }

    }


    if ("0123456789".includes(button)) {

      if (waitingForNewValue || value === "0") {
        setValue(button)
        setWaitingForNewValue(false)
      } else {
        setValue(value + button)
      }
    }

    else if (button === ".") {

      if (waitingForNewValue) {
        setValue("0.")
        setWaitingForNewValue(false)
      } else if (!value.includes(".")) {
        setValue(value + ".")
      }

    }



    else if ("+-*/".includes(button)) {

      if (previousValue !== null && operator !== null && !waitingForNewValue) {

        const result = computeResult(previousValue, value, operator)

        if (typeof result === "string") {
          setValue(result)
          setPreviousValue(null)
          setOperator(null)
          setHistory("")
          setWaitingForNewValue(true)
          return
        }

        setValue(String(result))
        setPreviousValue(String(result))
        setHistory(String(result) + " " + button)

      } else {

        setPreviousValue(value)
        setHistory(value + " " + button)

      }

      setOperator(button)
      setWaitingForNewValue(true)

    }



    else if (button === "=") {

      if (previousValue !== null && operator !== null) {

        const result = computeResult(previousValue, value, operator)

        setHistory(previousValue + " " + operator + " " + value + " =")

        setValue(String(result))

        setPreviousValue(null)
        setOperator(null)
        setWaitingForNewValue(true)

      }

    }


  }



  return (
    <div className="app">
      <div className="calculator">
        <h1>Calculator</h1>

        <Display history={history} value={value} />

        <Keypad onButtonClick={handleButtonClick} />
      </div>
    </div>
  )
}

export default App
