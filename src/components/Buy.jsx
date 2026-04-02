import React, { useState } from 'react'

const Buy = () => {

  const [count, setCount] = useState(0)

  const amit = () => {
    alert("hello world")
  }

  const welcome = () => {
    document.body.style.backgroundColor = "red"
    document.body.style.color = "white"
  }

  const counter = (value) => {
    setCount(value)
  }

  return (
    <>
      <div>
        <button onClick={amit}> show me </button>
        <button onClick={welcome}> show this </button>
        <button onClick={() => counter(20)}> click </button>

        <h2>Count: {count}</h2>
      </div>
    </>
  )
}

export default Buy;