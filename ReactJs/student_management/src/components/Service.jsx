import React from 'react'

const Service = ({sendData}) => {
  let{name,age}=sendData
  return (
    <>
    <h1>I am the service component</h1>
    <h4>{name}</h4>
    <h4>{age}</h4>

    </>
  )
}

export default Service