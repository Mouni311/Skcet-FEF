// import { useState,useEffect } from 'react'
// import './App.css'
// import Hello from './Component/Hello';
// function App() {
//   let [count, setCount] = useState(0);
//   let [type,setType]=useState("Even")
//   let add = () => {
//     setCount(count + 1);
//   };
//   let sub = () => {
//     setCount(count - 1);
//   };
//   let add5=()=>{
//     setCount(count+5);
//   }
//   let sub5 = () => {
//     setCount(count - 5);
//   };
//   useEffect(()=>
//   {
//       setType(count%2!=0? "Odd":"Even")
//   },[count])
//   return (
//     <div>
//       <Hello count={count}/>
//       <h1>Type:{type}</h1>
//       <button onClick={add} style={{ background: "red" }}>Increment</button>
//       <button onClick={sub} style={{ background: "orange" }}>Decrement</button>      
//       <button onClick={add5} style={{ background: "yellow" }}>Incrementby5</button>
//       <button onClick={sub5} style={{ background: "pink" }}>Decrementby5</button> 
//     </div>
//   )
// }
// export default App

//===============================================================================================
// import React,{useState,useEffect}from 'react'

// function App() {
//   let [email, setEmail] = useState("");
//   let [psw,setPassword]=useState("")
//   function submit(e)
//   {
//     e.preventDefault()
//     if(email=="" || psw==""){
//       alert("please fill all the details")}
//     else{
//       alert("form submitted")
//     }
//   }
//   return (
//     <div style={{backgroundColor:'pink'}}>
//       <center>
//       <form >
//         <h1>FORM</h1><br/><br/>
//         <input type="email" placeholder='enter email' onChange={(e)=>setEmail(e.target.value)}></input><br/><br/>
//         <input type="password" placeholder='enter password' onChange={(e)=>setPassword(e.target.value)}></input><br/><br/>
//         <input type='submit' onClick={submit}></input>
//       </form>
//       <h5>Email : {email}</h5>
//       <h6>Password : {psw}</h6>
//       </center>
//     </div>
//   )
// }

// export default App
// //===================================================================================================================================
// import React,{useState}from 'react'
// import Login from './Component/Login'
// import Signup from './Component/Signup'

// function App() {
//   const[page,SetPage]=useState("Login");
//   return (
//     <div>
      
//       <button onClick={()=>SetPage("Login")}>Login page</button>
//       <button onClick={()=>SetPage("Signup")}>Signup page</button>
//       {page=='Login'?<Login/>:<Signup/>}
//     </div>
//   )
// }

// export default App
//==================================  TODO LIST   =================================================================
// import React, {useState,useEffect } from 'react'
// import { toast,ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'
// import Todo from './Component/Todo'
// import './App.css'
// function App() {
  
//   const [todo,setTodo]=useState("")
//   const [alltodos,setAlltodos]=useState([])
//   const [edit,setEdit]=useState(false)
//   const [editindex, setEditindex]=useState(null)
  
  
//     useEffect(()=>{
//       let todos=JSON.parse(localStorage.getItem("todos")) || []
//       setAlltodos(todos)
//     },[alltodos])
  
//   function addTodo(e)
//   {
//     e.preventDefault()
//     if(todo.length<5 )
//     {
//       toast.warning("Todo length must >4")
//       return
//     }
//     let todos=JSON.parse(localStorage.getItem("todos")) || []
//     todos.push(todo)
//     setAlltodos(todos)
//     localStorage.setItem("todos",JSON.stringify(todos))
//     toast.success("Todo added successfully")

//   }
//   function handleDelete(index)
//   {
//     let todos=JSON.parse(localStorage.getItem("todos")) || []
//     let filteredtodos=todos.filter((todo,i)=>i!=index)
//     setAlltodos(filteredtodos)
//     localStorage.setItem("todos",JSON.stringify(filteredtodos))
//     toast.success("Todo deleted successfully")
//   }

//   function handleEdit(index)
//   {
//     setEdit(true);
//     setEditindex(index);
//   }

//   function Savetodo(e)
//   {
//     e.preventDefault()
//     let todos=JSON.parse(localStorage.getItem("todos")) || []
//     todos[editindex]=todo
//     setAlltodos(todos)
//     localStorage.setItem("todos",JSON.stringify(todos))
//     toast.success("Todo updated successfully")
//     setEdit(false)
//     setEditindex(null)
//     setTodo("")
//   }

//   return (
//     <div className='body'>
//       <ToastContainer/>
//       <h1 className="title">To Do List</h1>
//       <div className='box'>
//         <label style={{fontSize:20 }} >Enter todo :   </label>
//         <input type="text" onChange={(e)=>setTodo(e.target.value)}></input>
//         <button onClick={addTodo}>Add todo</button>
//       </div>
//       <div className='todos'>
//         {alltodos.map((todo,index)=>{
//           return(
//             <div>
//               <h2>{todo}</h2>
//               <div>
//                 {edit && editindex==index && <input  onChange={(e)=>setTodo(e.target.value)}/>}
//                 {edit  && editindex==index ? (<button onClick={Savetodo}>Save</button>)
//                 :(
//                   <>
//                   <button onClick={()=>handleEdit(index)}>Edit</button>
//                   <button onClick={()=>handleDelete(index)}>Delete</button>
//                   <button>Completed</button>
//                   </>
//                 )}
//               </div>
//             </div>
//           ) ;
          
//         })}
//         </div>
//     </div>
//   )
// }

// export default App

//======================================================================================================================


// import React, { Component } from 'react'
// import Home from './Home'
// import Class from './Class'
// export default class App extends Component {
//   render() {
//     return (
//       <div>
//         {/* <Class/> */}
//       </div>
//     )
//   }
// }

//=================================================================================================================================
// import React from 'react'
// import { BrowserRouter as Router,Routes ,Route } from 'react-router-dom'
// import Signup from './Component/Signup'
// import Login from './Component/Login'
// import Home from './Home'
// import Header from './Header'
// import PNF from './Component/PNF'
// import './App.css'
// import { ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'

// function App() {
//   return (
//     <div id="root">
      
//       <Router>
        
//         <Header/>
//         <main className='main-content'>
//         <Routes>
//           <Route exact path="/" element={<Home/>} />
//           <Route exact path="/login" element={<Login/>} />
//           <Route exact path="/signup" element={<Signup/>} />
//           <Route exact path="/*" element={<PNF/>} />

//         </Routes>
//         <ToastContainer/>
//         </main>
//       </Router>
//     </div>
//   )
// }

// export default App
//===============================================================================================

// import React from 'react'
// const products=[
  
// ]
// function App() {
//   <div className='parent'>
//     {products.map((prod,index)=>)}
//   return (
//     <div>
//       <img src={prod.image} alt="image"/>
//       <h2>{prod.name}</h2>
//       <p>price: ₹{prod.price}</p>
//     </div>
//   )
//   </div>
// }

// export default App
//==================================================================================================================
// import React, {useState,useEffect } from 'react'
// import { toast,ToastContainer } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'
// import './App.css'
// function App() {
  
//   const [idea,setidea]=useState("")
//   const [allideas,setAllideas]=useState([])
//   const [edit,setEdit]=useState(false)
//   const [editindex, setEditindex]=useState(null)
  
  
//     useEffect(()=>{
//       let ideas=JSON.parse(localStorage.getItem("ideas")) || []
//       setAllideas(ideas)
//     },[allideas])
  
//   function addidea(e)
//   {
//     e.preventDefault()
//     if(idea.length<5 )
//     {
//       toast.warning("idea length must >4")
//       return
//     }
//     let ideas=JSON.parse(localStorage.getItem("ideas")) || []
//     ideas.push(idea)
//     setAllideas(ideas)
//     localStorage.setItem("ideas",JSON.stringify(ideas))
//     toast.success("idea added successfully")

//   }
//   function handleDelete(index)
//   {
//     let ideas=JSON.parse(localStorage.getItem("ideas")) || []
//     let filteredideas=ideas.filter((idea,i)=>i!=index)
//     setAllideas(filteredideas)
//     localStorage.setItem("ideas",JSON.stringify(filteredideas))
//     toast.success("idea deleted successfully")
//   }

//   function handleEdit(index)
//   {
//     setEdit(true);
//     setEditindex(index);
//   }

//   function Saveidea(e)
//   {
//     e.preventDefault()
//     let ideas=JSON.parse(localStorage.getItem("ideas")) || []
//     ideas[editindex]=idea
//     setAllideas(ideas)
//     localStorage.setItem("ideas",JSON.stringify(ideas))
//     toast.success("idea updated successfully")
//     setEdit(false)
//     setEditindex(null)
//     setidea("")
//   }

//   return (
//     <div className='body'>
//       <ToastContainer/>
//       <h1 className="title">Quickpitch Sandbox</h1>
//       <div className='box'>
//         <label style={{fontSize:30 }} >+</label>
//         <input type="text" onChange={(e)=>setidea(e.target.value)}></input>
//         <button onClick={addidea}>Add idea</button>
//       </div>
//       <div className='ideas'>
//         {allideas.map((idea,index)=>{
//           return(
//             <div>
//               <h2>{idea}</h2>
//               <div>
//                 {edit && editindex==index && <input  onChange={(e)=>setidea(e.target.value)}/>}
//                 {edit  && editindex==index ? (<button onClick={Saveidea}>Save</button>)
//                 :(
//                   <>
//                   <button onClick={()=>handleEdit(index)}>Edit</button>
//                   <button onClick={()=>handleDelete(index)}>Delete</button>
//                   </>
//                 )}
//               </div>
//             </div>
//           ) ;
          
//         })}
//         </div>
//     </div>
//   )
// }

// export default App

//===========================================================================================================================
//API HNADLING
// import React from 'react'
// function App() {
//   <div className='parent'>
//     {products.map((prod,index)=>)}
//   return (
//     <div>
//       <img src={prod.image} alt="image"/>
//       <h2>{prod.name}</h2>
//       <p>price: ₹{prod.price}</p>
//     </div>
//   )
//   </div>
// }

// export default App
//=================================================================================================
// import React from 'react'

// function App() {
//   return (
//     <div>
//       <h2>DATA1 ENV: {process.env.REACT_APP_VAR1}</h2>
//       <h2>Mode : {process.env.NODE_ENV}</h2>
//     </div>
//   )
// }

// export default App
//=======================================================================================================================
// import React,{useState,createContext}from 'react'
// import Child from './Component/Child'
// import Gchild from './Component/Gchild';

// export const moneyContext=createContext();

// function App() {
//   const  [money, setMoney]=useState(900)
//   const [name,setName]=useState("Ashu")
//   return (
//     <div>
//       <moneyContext.Provider value={{money,setMoney,name}}>
//         <Child/>
//         <Gchild/>
//       </moneyContext.Provider>

//     </div>
//   )
// }
// export default App
//============================================================================
// import React from 'react'
// import ExpenseTracker from './Component/ExpenseTracker'
// function App() {
//   return (
//     <div>
//       <ExpenseTracker/>
//     </div>
//   )
// }

// export default App
//================================================================================================================
import React from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Home2 from './Pages/Home2'
import Product from './Pages/Product'
import PNF2 from './Pages/PNF2'
import Header2 from './Component/Header2'

function App() {
  return (
    <div>
        <Router>
            <Header2/>
            <Routes>
                <Route exact path="/" element={<Home2/>}/>
                <Route exact path="/Home2" element={<Home2/>}/>
                <Route exact path="/Product" element={<Product/>}/>
                <Route exact path="*" element={<PNF2/>}/>
            </Routes>
        </Router>
        
    </div>
  )
}

export default App