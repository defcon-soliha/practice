//import React from 'react'

// const User = () => {
//   return (
//     <div>
//       <h1>user component {sum()}</h1>
//       <Project />

//     </div>
//   )
// }
//                  // component

// function Project() {
//   return (
//     <div>
//       <h1>this is my react project</h1>
//     </div>
//   )
// }


 
//  function sum() {
//    return (10+10)
   
//  }
 

// export default User ;
// import { useState } from "react";
// const Counter=()=>{
//  const [Count,setCount]=useState(0)
//  return(
//   <div>
//     <h1>Counter:{Count}</h1>
//     <button onClick={()=>setCount(Count+1)}>Counter</button>
//   </div>
//  )
// }
//export default Counter;
import React from 'react'

function User({user}) {
    
  return (
    <div>
      {/* <h1>{name}</h1>
      <h1>{age}</h1> */
      }
      <h1>my name is {user.name}</h1>
      <h2>my age is {user.age}</h2>
    </div>
  )
}

export default User
