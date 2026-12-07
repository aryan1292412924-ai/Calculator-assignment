import './Button.css'
function Button({ label, extraClass, onClick }) {
    return (
        <button
            className={extraClass}
            onClick={onClick}
        >{label}</button>
    )
}

export default Button