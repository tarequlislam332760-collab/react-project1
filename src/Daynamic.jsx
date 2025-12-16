import React from 'react'
import './Style.css'
const Daynamic = (Props) => {

  return (
    <div className='div7'>
<h2 className='h2'>This is a Daynamic Class</h2>
<h3>name:{Props.name}</h3>
<p>age:{Props.age}</p>
<h3>Profation:{Props.Profation}</h3>
    </div>

    
  )
}

export default Daynamic