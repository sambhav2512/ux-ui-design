import React from 'react'
import Navbar from './Navbar'
import Center from './Center'

const Page1 = (props) => {
  return (    
    <div className='h-screen w-full'>
      <Navbar/>
    <div className='flex flex-nowrap overflow-x-auto gap-2'> 
     {props.users.map(function(elem ,idx){
       return <Center key={idx} id={idx} name={elem.name} para={elem.para} img={elem.img}/> 
     })}
    </div>  
    </div>
  )
}
export default Page1