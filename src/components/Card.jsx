import Button from './Button'
import Details from './Details'
import Image from './Image'
import Title from './Title'
import api from '../api'
import { useState } from 'react'
import "./Card.css"

function Card({data, numPage, numTotal, nextHandle, previousHandle}){

    const imageUrl = data.image_url?.startsWith('http')
        ? data.image_url
        : `https://res.cloudinary.com/dd7vsxg0m/image/upload/${data.image_url?.trim()}`

    // Card.js - Adicione as classes CSS
return (
    <div className="dc-card-container">
        <div className="dc-card-header">
            <Title text={data.name} numPage={numPage} numTotal={numTotal} />
        </div>
        
        <div className="dc-card-body">
            <Image width={350} height={250} src={imageUrl} alt={data.name} className="dc-card-img" />
            <Details description={data.description} />
        </div>

        <div className="dc-card-footer">
            <Button onClick={previousHandle} text="Previous" className="btn-dc secondary"/>
            <Button onClick={nextHandle} text="Next" className="btn-dc primary"/>
        </div>
    </div>
)
}

export default Card