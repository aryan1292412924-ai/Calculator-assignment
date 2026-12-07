
import Button from './Button.jsx'
import './Keypad.css'

function Keypad({ onButtonClick }) {
    return (
        <div className="keypad">

            <Button label="C" extraClass="clear" onClick={() => onButtonClick("C")} />
            <Button label="DEL" extraClass="delete" onClick={() => onButtonClick("DEL")} />
            <Button label="/" extraClass="operator" onClick={() => onButtonClick("/")} />

            <Button label="7" extraClass="number" onClick={() => onButtonClick("7")} />
            <Button label="8" extraClass="number" onClick={() => onButtonClick("8")} />
            <Button label="9" extraClass="number" onClick={() => onButtonClick("9")} />
            <Button label="*" extraClass="operator" onClick={() => onButtonClick("*")} />

            <Button label="4" extraClass="number" onClick={() => onButtonClick("4")} />
            <Button label="5" extraClass="number" onClick={() => onButtonClick("5")} />
            <Button label="6" extraClass="number" onClick={() => onButtonClick("6")} />
            <Button label="-" extraClass="operator" onClick={() => onButtonClick("-")} />

            <Button label="1" extraClass="number" onClick={() => onButtonClick("1")} />
            <Button label="2" extraClass="number" onClick={() => onButtonClick("2")} />
            <Button label="3" extraClass="number" onClick={() => onButtonClick("3")} />
            <Button label="+" extraClass="operator" onClick={() => onButtonClick("+")} />

            <Button label="0" extraClass="zero" onClick={() => onButtonClick("0")} />
            <Button label="." extraClass="number" onClick={() => onButtonClick(".")} />
            <Button label="=" extraClass="equals" onClick={() => onButtonClick("=")} />

        </div>
    )
}

export default Keypad
