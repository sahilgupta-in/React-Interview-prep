import { useState } from "react";

function Skills () {
    const [skills, setSkills] = useState([]);

    const handleChange = (event) => {
        const { value, checked } = event.target;
        if (checked) {
            setSkills(prevSkills => [...prevSkills, value]);
        } else {
            setSkills(prevSkills => prevSkills.filter(skill => skill !== value));
        }
        console.log("Selected skills:", skills);
    }

    return(
        <div>
            <input type="checkbox" value="php" id="php" checked={skills.includes("php")} onChange={handleChange} />
            <label htmlFor="php">PHP</label>
            <input type="checkbox" value="java" id="java" checked={skills.includes("java")} onChange={handleChange} />
            <label htmlFor="java">Java</label>
            <input type="checkbox" value="javascript" id="javascript" checked={skills.includes("javascript")} onChange={handleChange} />
            <label htmlFor="javascript">Javascript</label>
            <input type="checkbox" value="c++" id="cpp" checked={skills.includes("c++")} onChange={handleChange} />
            <label htmlFor="cpp">C++</label>
        </div>
    )
}

export default Skills;
