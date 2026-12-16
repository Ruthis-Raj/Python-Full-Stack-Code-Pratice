import React, { useContext } from 'react'
import { Usercontext } from '../App'

const AboutTwo = () => {
    let {name,age}=useContext(Usercontext)
    
  return (
    <>
    <h1>{name}</h1>
    <h1>{age}</h1>
    </>
  )
}

export default AboutTwo