import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import  './App.css'
import User from './User'

// function App() {
//   const my_name=""
//  const name ="soliha";
//  function operation(a,b,op){
//    if(op=="+"){
//     return(a+b)
//    }
//    else if(op=="-"){
//     return(a-b)
//    }
//    else {
//     return(a*b)
//    }
//  }
 
// const callFun=(name)=>{
//   alert (name)
//  }
//   return (
//     <>
//   <h1> My name is {name}</h1>

//    <h1>{operation(2,4,"-")}</h1>
//    <h1>{my_name?my_name:"not found"}</h1>
//    <button onClick={()=>callFun("apple")}>"Apple"</button>
   
//     </>
//   )
// }


 
// import React from 'react'

// function App() {
// const [fruit,setFruit]=useState("APPLE");
//  const  changeFruit = () => {
//     setFruit("banana")
//   }
//   return (
//     <div>
//       <h1>{fruit}</h1>
//       <button onClick={changeFruit}>change fruits</button>
//       <Counter />
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import User from './User'


// function App() {                               //toggle3
//   const [count,setCount]=useState(0)
//   return (
//     <div>
//       <h1>COUNT:{count}</h1>
//       {
//        count==0?<h1>Condition 0</h1>
//        :count==1?<h1>Condition 1</h1>
//        :count==2?<h1>Condition 2</h1>
//        :count==3?<h1>Condition 3</h1>
//        :<h1>NO Condition</h1>
//       } 
//       <button onClick={()=>setCount(count+1 )}>TOGGLE</button>
//     </div>
//   )
// }

// export default App;
import React from 'react'                       //props
import College from './College'
import Student from './Student'

function App() {
  // let userName="soliha malik";
  // let age=30;
  let userObj1={

     name:"soliha malik",
     age:"30"
     
  }
  let collName=["iit" ,"mit", "nit"]
  const [student,setstudent]=useState()
  return (
    <div>
      <h1>Props in React JS</h1>
      {student && <Student name={student} />}


      <button onClick={()=>setstudent("basker")}>update name</button>


      <College name={collName[0]}/>
      <College name={collName[1]}/>
      <College name={collName[2]}/>
      {/* <User name="solihamalik" age={70} /> */}
       {/* or<User name={userName} age={age} /> */}
       <User user={userObj1} />
    </div>
  )
}

export default App
