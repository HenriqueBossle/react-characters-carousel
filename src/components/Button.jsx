
function Button({ onClick, text, className }) {
    return (
        <button 
            onClick={onClick} 
            className={`btn-dc-base ${className}`}
        >
            {text}
        </button>
    )
}

export default Button