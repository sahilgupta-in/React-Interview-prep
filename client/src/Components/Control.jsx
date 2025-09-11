import React, { useState } from "react";

function Control() {
    const [name, setname] = useState("");
    const [age, setage] = useState("");
    const [email, setemail] = useState("");

    return (
        <div>
            <h1>Enter your details</h1>
            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setname(e.target.value)}
            />
            <br />
            <input
                type="text"
                placeholder="Enter your age"
                value={age}
                onChange={(e) => setage(e.target.value)}
            />
            <br />
            <input
                type="text"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setemail(e.target.value)}
            />
            <br />
            <button>Submit</button>
            <button onClick={() => { setemail(""); setname(""); setage(""); }}>Clear</button>
            <div>
                <p>Name: {name}</p>
                <p>Age: {age}</p>
                <p>Email: {email}</p>
            </div>
        </div>
    );
}

export default Control;