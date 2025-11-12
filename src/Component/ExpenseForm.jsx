import React,{useContext,useState} from 'react'
import { ExpenseContext } from './ExpenseTracker'

function ExpenseForm() {
    const {expenses,setExpenses,total,setTotal,price,setPrice,name,setName}=useContext(ExpenseContext)
    const [err,setErr]=useState(false)
    function handleSubmit(e)
    {
        e.preventDefault()
        if(price<0)
        {
            setErr(true)
            return
        }
        else{
            let items=expenses
            items.push({name,price})
            setExpenses(items)
            setTotal(total+parseInt(price))
        }
    }
  return (
    <div>
        <form>
        <input type="text" placeholder='Enter product' onChange={(e)=>setName(e.target.value)} required/>
        <input type="number" placeholder='Enter Amount' onChange={(e)=>setPrice(e.target.value)} required/>
        <button onClick={handleSubmit}>Add expense</button>
        {err && <p></p>}
        </form>
    </div>
  )
}

export default ExpenseForm