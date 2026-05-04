import { useState } from "react"
import "./Details.css"

function Details({ description }) {
    const [show, setShow] = useState(false)

    return (
        <div className="dc-details-container">
            <button 
                type="button" 
                className={`dc-details-btn ${show ? 'active' : ''}`} 
                onClick={() => setShow(!show)}
            >
                <span>{show ? "HIDE DATA" : "VIEW DETAILS"}</span>
                <span className="dc-arrow">{show ? "▲" : "▼"}</span>
            </button>
            
            <div className={`dc-details-content ${show ? 'show' : ''}`}>
                <p>{description}</p>
            </div>
        </div>
    )
}

export default Details