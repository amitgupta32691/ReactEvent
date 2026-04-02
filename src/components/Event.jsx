import React from 'react'

const Event = () => {
    const name=()=>{
        alert("welcome to apna college")
    }
    const amit=()=>{
        document.body.style.backgroundColor="white"
        document.body.style.color="black"
    }
const aa=()=>{
        document.body.style.backgroundColor="black"
        document.body.style.color="white"
    }
    let count=0;
      console.log("count value after", count)
    let counter=(value)=>{
        count=value;
        alert("this is "+value)
        console.log("count value before", count)
    }


  return (
    <div>
      <div> <h1> Event</h1>
          <button onClick={name}> click me </button>
      </div>
      <div> 
<button onClick={amit}> color change</button>
<button onClick={aa}> color change</button>
<h1> counter={count}</h1>
<button onClick={()=>counter(20)}>click </button>

          </div>
    </div>

  )
}

export default Event