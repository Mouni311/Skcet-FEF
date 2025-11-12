import React, {useState,useEffect } from 'react'
import { toast,ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'
function Inno() {
  
  const [idea,setidea]=useState("")
  const [allideas,setAllideas]=useState([])
  const [edit,setEdit]=useState(false)
  const [editindex, setEditindex]=useState(null)
  
  
    useEffect(()=>{
      let ideas=JSON.parse(localStorage.getItem("ideas")) || []
      setAllideas(ideas)
    },[allideas])
  
  function addidea(e)
  {
    e.preventDefault()
    if(idea.length<5 )
    {
      toast.warning("idea length must >4")
      return
    }
    let ideas=JSON.parse(localStorage.getItem("ideas")) || []
    ideas.push(idea)
    setAllideas(ideas)
    localStorage.setItem("ideas",JSON.stringify(ideas))
    toast.success("idea added successfully")

  }
  function handleDelete(index)
  {
    let ideas=JSON.parse(localStorage.getItem("ideas")) || []
    let filteredideas=ideas.filter((idea,i)=>i!=index)
    setAllideas(filteredideas)
    localStorage.setItem("ideas",JSON.stringify(filteredideas))
    toast.success("idea deleted successfully")
  }

  function handleEdit(index)
  {
    setEdit(true);
    setEditindex(index);
  }

  function Saveidea(e)
  {
    e.preventDefault()
    let ideas=JSON.parse(localStorage.getItem("ideas")) || []
    ideas[editindex]=idea
    setAllideas(ideas)
    localStorage.setItem("ideas",JSON.stringify(ideas))
    toast.success("idea updated successfully")
    setEdit(false)
    setEditindex(null)
    setidea("")
  }

  return (
    <div className='body'>
      <ToastContainer/>
      <h1 className="title">To Do List</h1>
      <div className='box'>
        <label style={{fontSize:20 }} >Enter idea :   </label>
        <input type="text" onChange={(e)=>setidea(e.target.value)}></input>
        <button onClick={addidea}>Add idea</button>
      </div>
      <div className='ideas'>
        {allideas.map((idea,index)=>{
          return(
            <div>
              <h2>{idea}</h2>
              <div>
                {edit && editindex==index && <input  onChange={(e)=>setidea(e.target.value)}/>}
                {edit  && editindex==index ? (<button onClick={Saveidea}>Save</button>)
                :(
                  <>
                  <button onClick={()=>handleEdit(index)}>Edit</button>
                  <button onClick={()=>handleDelete(index)}>Delete</button>
                  <button>Completed</button>
                  </>
                )}
              </div>
            </div>
          ) ;
          
        })}
        </div>
    </div>
  )
}

export default Inno