function Card(Props) {
    return (
        <div className="container">
            <img className="image" src={Props.src}></img>
            <p className="title" >
                Hello {Props.name}
            </p>
            <p className="sub">
                {Props.para}
            </p>
        </div>
    )
}

export default Card;