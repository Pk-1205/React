import { useState } from "react";

export default function Form() {
    let [fullName, setFullName] = useState("Prasoon");

    let handleNameChange = (event) =>{
        console.log(event.target.value);
        setFullName(event.target.value)
    }
    return (
        <form action="">
            <label htmlFor="UserName">Full Name</label>
            <input type="text" placeholder="Enter your name" value={fullName} onChange={handleNameChange} id="UserName" />
            <button>Submmit</button>
        </form>
    );
}
