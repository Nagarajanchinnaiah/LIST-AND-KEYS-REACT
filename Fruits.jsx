import React from "react";
function Fruits(){
    const fruits=["Apple","Banana","Orange","pineapple","cheery","lemon","dragon fruit"]
    return(
        <>
        <h1>Fruits List</h1>
        <ul>
           
            {
                fruits.map((fruit, index)=>(
                    <li key={index}>{fruit}</li>
                ))
            }

        
        </ul>

      <ol>
            {
                fruits.map((fruit, index)=>(
                    <li key={index}>{fruit}</li>
                ))
            }
        </ol>
        <section>
            <option >
                PLEASE SELECT ANY ONE FRUIT
            </option>
            {
                 fruits.map((fruit, index)=>(
                    <option key={index}>{fruit}</option>
                ))

            }
        </section>

        </>
    )
}
export default Fruits