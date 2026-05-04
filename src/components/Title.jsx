function Title({text, numPage, numTotal}){
    return(
        <>
            <h1>{text}</h1>
            <p>{numPage} of {numTotal}</p>
        </>
    )
}

export default Title