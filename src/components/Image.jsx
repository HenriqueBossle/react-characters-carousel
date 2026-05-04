import "./Image.css"

function Image({ src, alt, size }) {
    return (
        <div className="dc-image-wrapper">
            <img 
                src={src} 
                alt={alt} 
                className="dc-card-img" 
                style={{ width: size ? `${size}%` : '100%' }} 
            />
        </div>
    )
}

export default Image