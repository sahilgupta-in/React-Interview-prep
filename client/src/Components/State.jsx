import { useState } from "react";

const Usecolor = () => {
    const [color, setColor] = useState("red");
    

    const changeColor = () => {
        setColor("yellow");
    }

    return (
        <div>
            <h1>Change the color:{color}</h1>
            
            <button onClick={changeColor}>Click</button>
        </div>
    );
};

export default Usecolor;