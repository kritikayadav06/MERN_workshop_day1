import React, { Component } from 'react'

export default class ClassComponents extends Component {
    constructor(props){
        super(props);
        this.state={
            count:0,
            name:"Sachin"
        }
    }
    increment=()=>{
        this.setState({
            count: this.setState.count +1
        })
    }
  render() {
    return (
      <div>
       <p>{this.state.count}</p>
       <p>{this.state.name}</p>
       <button onClick={this.increment}>+</button>
      </div>
    )
  }
}
