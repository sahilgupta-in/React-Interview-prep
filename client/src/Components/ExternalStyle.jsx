import React from "react"
import "../Components/Style.css"
import img from "../assets/images.jpeg"

function ExternalStyle () {
    return(
        <div className="container">
        <div className="card">
            <img className="img" src={img} alt="" />
            <h1 className="heading">Sahil Gupta</h1>
            <p className="para">Content Creator</p>
        </div>
        <div className="card">
            <img className="img" src={img} alt="" />
            <h1 className="heading">Sahil Gupta</h1>
            <p className="para">Content Creator</p>
        </div>
        <div className="card">
            <img className="img" src={img} alt="" />
            <h1 className="heading">Sahil Gupta</h1>
            <p className="para">Content Creator</p>
        </div>
        <div className="card">
            <img className="img" src={img} alt="" />
            <h1 className="heading">Sahil Gupta</h1>
            <p className="para">Content Creator</p>
        </div>
        <div className="card">
            <img className="img" src={img} alt="" />
            <h1 className="heading">Sahil Gupta</h1>
            <p className="para">Content Creator</p>
        </div>
        </div>
        
        
    )
    

}

export default ExternalStyle