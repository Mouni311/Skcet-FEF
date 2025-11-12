import React ,{useState}from 'react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function Signup() {
    const[name,setName]=useState("")
    const[email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    function handleSignup(e)
    {
        e.preventDefault()
        if(!name|| !email|| !password)
        {
            toast.warning("please fill all the details")
        }
        const user={name,email,password}
        let users=JSON.parse(localStorage.getItem("users")) ||[]
        console.log(users);
        users.push(user)
        localStorage.setItem("users", JSON.stringify(users)) 
    }
  return (
    <div className='card'>
         <form className='form-group'>
            <h1 style={{textAlign:'center'}}>Signup Page</h1><br/><br/>
            <input type='text' placeholder='Full name' onChange={(e)=>setName(e.target.value)}/><br/><br/>

            <input type='email' placeholder='email'  onChange={(e)=>setEmail(e.target.value)}/><br/><br/>
            <input type='password' placeholder='password'  onChange={(e)=>setPassword(e.target.value)}/><br/><br/>
            <button  className='btn-primary' onClick={handleSignup}>Submit</button>
        </form>
    </div>
  )
}

export default Signup
//=====================================================================================================================
