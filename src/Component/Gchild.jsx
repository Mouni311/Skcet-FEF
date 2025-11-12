import React,{useContext} from 'react'
import { moneyContext } from '../App' 

function Gchild() {
    const {money,setMoney}=useContext(moneyContext)
    function add500()
    {
        setMoney(money+500)
    }
  return (
    <div>
        <h2>Money : {money}</h2>
        <button onClick={add500}>Add 500</button>
    </div>
  )
}

export default Gchild