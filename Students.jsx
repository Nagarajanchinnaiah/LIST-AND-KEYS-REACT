import React, { useState } from "react";
function Students(){
    const [Students,SetStudents]=useState([
        {id:1,name:"Nagarajan",grade:"A"},
        {id:2,name:"sathiya",grade:"O"},
        {id:3,name:"Mukil",grade:"A+"}
    ])
    return(
        <>
        <h1>Student List </h1>
        <ul>
            {
                Students.map((student)=>(
                   <li key={student.id}>ID - {student.id} Name - {student.name} Grade - {student.grade}</li>
                ))
            }

        </ul>
        </>
    )
}
export default Students