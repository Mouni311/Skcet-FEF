
import React, { Component } from 'react'

export default class Class extends Component {
    constructor()
    {
        super();
        this.state={count:0}
    }
    componentDidMount()
    {
       this.timer=setInterval(()=>{
        this.setState({count:this.state.count+1})
       },1000)
    }
    componentDidUpdate()
    {
        console.log("component updated")
    }
    componentWillUnmount()
    {
        console.log("component deleted")
        clearInterval(this.timer)
    }
inc=()=>{
    this.setState({count:this.state.count+1})
}

  render() {
    return (
      <div>
        <h1>Count : {this.state.count}</h1>
        <button onClick={this.inc}>click me!</button>
      </div>
    )
  }
}
