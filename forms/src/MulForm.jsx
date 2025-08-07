import { useState } from "react";

export default function MulForm() {
   
    let [formdata, setFormData] =useState({
        fullName: "",
        userName:""
    })

    
 const handleCommanNameChange = (event) => {
        const fieldName = event.target.name;
        const fieldValue = event.target.value;
        setFormData({
            ...formdata,
            [fieldName]: fieldValue
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault(); // Prevents form from reloading the page
        setFormData({
            fullName: "",
            userName: ""
        })
    }
       


    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="userName">User Name</label>
            <input
                type="text"
                placeholder="Enter your username"
                value={formdata.userName}
                onChange={handleCommanNameChange}
                id="userName"
                name="userName"
            />
            <br /><br />
            <label htmlFor="fullName">Full Name</label>
            <input
                type="text"
                placeholder="Enter your full name"
                value={formdata.fullName}
                onChange={handleCommanNameChange}
                id="fullName"
                name="fullName"
            />
            <br /><br />
            <button type="submit">Submit</button>
        </form>
    );
    }
