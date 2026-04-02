import React from 'react'

const Product = () => {
    const name={
        backgroundcolor:"blue",
        margin:'20px'
    }
  return (
    <div style={{backgroundColor:"red",margin:"20px",borderRadius:"50px"}}><h2> this is heading </h2>
    
    <h2 style={name}> this is headinh</h2>
    
    </div>
  )
}

export default Product;