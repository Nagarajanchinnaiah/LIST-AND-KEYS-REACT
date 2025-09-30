import React, { useState } from "react";

function PersonForm(){
    const [user, setUser]=useState({
        name:"Nagarajan",
        age:21,
        location:"Pudukkottai",
        email:"naga@gmail.com"
    })

    return(
        <>
        <ul>
            <li>Name : {user.name}</li>
            <li>Age : {user.age}</li>
            <li>Location : {user.location}</li>
            <li>Email : {user.email}</li>
        </ul>
        </>
    )
}
export default PersonForm