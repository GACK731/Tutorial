function MapComp(){
    const data = [{
        title : "sgjsgfsj",
        sub : "fjfjyrhf",
        img : "color.jpg"
    },
    {
        title : "ddd",
        sub : "hhhhhh",
        img: ""
    },
     {
        title : "jjjjjj",
        sub : "hhhhhh",
        img: "color.jpg"
    },



    ]

    return(
        <div>
            {data.map((value,i)=>(
                <div className="container">
            <img className="image" src={value.img}></img>
            <p className="title" >
                Hello {value.title}
            </p>
            <p className="sub">
                {value.sub}
            </p>
        </div>
            ))}
        </div>
    )
}

export default MapComp;