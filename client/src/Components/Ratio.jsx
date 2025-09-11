import { useState } from "react";

function Ratio () {
    const [gender, setGender] = useState("");

    return(
        <div>
            <h1>the ratio is</h1>
            <input type="radio" value="male" id="male" name="gender" onChange={(e) => setGender(e.target.value)} />
            <label htmlFor="male">Male</label>
            <input type="radio" value="female" id="female" name="gender" onChange={(e) => setGender(e.target.value)} />
            <label htmlFor="female">Female</label>
            <p>Selected gender: {gender}</p>
        </div>
    )
}

export default Ratio;