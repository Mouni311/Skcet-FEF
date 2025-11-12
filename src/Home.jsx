// import React,{useState} from 'react'

// function Home() {
//     const [count , setCount]=useState(0)
//     useEffect(()=>{
//         const timer=setInterval(()=>{
//             setCount(count+1)
//         },1000)
//         return()=>{
//             clearInterval(timer)
//         }
//     },[count])
//   return (
//     <div>
//         <h1>Count : {count}</h1>
//     </div>
//   )
// }

// export default Home

//=================================================================================================================================
import React from 'react'

function Home() {
  return (
    <div className="home-container card">
      <h1>Welcome to our website!....</h1>
    </div>
  )
}

export default Home