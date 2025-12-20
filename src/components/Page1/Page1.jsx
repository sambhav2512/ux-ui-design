import React, { useContext } from 'react'
import Navbar from './Navbar'
import Center from './Center' 
import { PeopleData } from '../context/People'
const Page1 = () => {
const data = useContext(PeopleData)
  return (    
    <div className='h-screen w-full'>
      <Navbar/>
    <div className='flex flex-nowrap overflow-x-auto gap-2'> 
    {data.map(function(elem ,idx){
      return <Center key={idx} id={idx} elem={elem}/>
    })}
    </div>  
    </div>
  )
}
export default Page1