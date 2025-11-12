import React,{useContext} from 'react'
import { moneyContext } from '../App' 

function Child() {
    const {name}=useContext(moneyContext)
  return (
    <div>
        <h2>Name: {name}</h2>
    </div>
  )
}

export default Child