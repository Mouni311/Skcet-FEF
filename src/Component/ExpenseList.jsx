import React,{useContext} from 'react'
import { ExpenseContext } from './ExpenseTracker'

function ExpenseList() {
    const {expenses,total}=useContext(ExpenseContext)
  return (
    <div>
        <ul>
       {expenses.map((ex,i)=>{
        return(
             <li>
                {ex.name}-${ex.price}
             </li>
        )
       })}
       </ul>
       <h1>Total :{total}</h1>
    </div>
  )
}
export default ExpenseList