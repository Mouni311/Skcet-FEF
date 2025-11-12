import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
function Login() {

    const navigate=useNavigate()
    function handleLogins()
    {
        navigate('/')
    }
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    function handleLogin(e)
    {
        e.preventDefault();
        if(!email || !password)
        {
            toast.warning("please fil the data")
            return
        }
        let users=JSON.parse(localStorage.getItem("users")) || []
        for(let user of users)
        {
            if(user.email===email)
            {
                if(user.password===password)
                {
                    toast.success('login successful',user.name)
                    return
                }
                else{
                    toast.error("incorrect password")
                    return
                }
            }
        }
        toast.error("user not found")
        return;
    }
  return (
    <div className="card">
        <ToastContainer/>
        <form className="form-group">
            <h1 style={{textAlign:'center'}}>Login Page</h1><br/>
            <input type='email' placeholder='email' onChange = {(e)=>{setEmail(e.target.value)}}/><br/><br/>
            <input type='password' placeholder='password' onChange={(e)=>{setPassword(e.target.value)}}/><br/><br/>
            <button className='btn-primary'  onClick={handleLogin}>Submit</button><br/><br/>
            <button  onClick={handleLogins}>Login now!!</button>
        </form>
    </div>
  )
}

export default Login
