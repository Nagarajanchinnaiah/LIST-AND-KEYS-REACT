import React ,{useState} from "react";
function InputField(){
    const [name,setName]=useState("FULL STACK WEB DEVELOPER")
    return(
        <>
        <input type="text"placeholder="enter the name" value={name}
        onChange={(event)=>setName(event.target.value)}/>
        <h2>FRONT END DEVELOPER</h2>
        </>
    )
}
export default InputField