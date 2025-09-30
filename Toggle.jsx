import React ,{use, useState} from "react";
function Toggle()
{
    const [isVissible,setIsVisiible]=useState(true) 
    return(
        <>
        <button onClick={()=>setIsVisiible(!isVissible)}>
            {
                isVissible ? "hide" : "show"
            }Message
        </button>
        {
            isVissible && <h1>FULL STACK WEB DEVELOPMENT </h1>
        }
        </>

    )
}
export default Toggle