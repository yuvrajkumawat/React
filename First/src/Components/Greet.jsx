import React from 'react'
import Contactclass from './ContactClass'

export default function Greet(props) {
  return (
    <div>
    <h1>Hello {props.fname} your is {props.age} </h1>

    <Contactclass fn = {props.fname}/>
    </div>
  )
}
