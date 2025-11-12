import React,{createContext,useState} from 'react'
import ExpenseForm from "./ExpenseForm"
import ExpenseList from './ExpenseList'

export const ExpenseContext = createContext()

function ExpenseTracker() {
    const [expenses,setExpenses]=useState([])
    const [total,setTotal]=useState(0)
    const [name,setName]=useState("")
    const [price,setPrice]=useState(0)
  return (
    
    <div>
        <ExpenseContext.Provider value={{expenses,setExpenses,total,setTotal,name,setName,price,setPrice}}>
            <h1>Expense Tracker</h1>
            <ExpenseForm/>
            <ExpenseList/>
        </ExpenseContext.Provider>
    </div>
  )
}

export default ExpenseTracker