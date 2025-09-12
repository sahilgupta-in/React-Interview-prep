import React from "react";
import img from "../assets/avatar-man.png"


function InlineStyle (){
    return (
        
    <div style={{display:"flex", flexWrap:"wrap", gap:"5px"}}>
        
        
        <div style={{border:"1px solid black",width:"200px",padding:"5px"}}>
    <img style={{width:"200px"}} src={img} alt="user" />
    <h3>Sahil Gupta</h3>
    <p>Software Developer</p>
    </div> 
    <div style={{border:"1px solid black",width:"200px",padding:"5px"}}>
    <img style={{width:"200px"}} src={img} alt="user" />
    <h3>Sahil Gupta</h3>
    <p>Software Developer</p>
    </div>

<div style={{border:"1px solid black",width:"200px",padding:"5px"}}>
    <img style={{width:"200px"}} src={img} alt="user" />
    <h3>Sahil Gupta</h3>
    <p>Software Developer</p>
    </div>

<div style={{border:"1px solid black",width:"200px",padding:"5px"}}>
    <img style={{width:"200px"}} src={img} alt="user" />
    <h3>Sahil Gupta</h3>
    <p>Software Developer</p>
    </div>

<div style={{border:"1px solid black",width:"200px",padding:"5px"}}>
    <img style={{width:"200px"}} src={img} alt="user" />
    <h3>Sahil Gupta</h3>
    <p>Software Developer</p>
    </div>


    </div>
    )
}

export default InlineStyle;