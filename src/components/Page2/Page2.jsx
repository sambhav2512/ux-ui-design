import React, { useContext } from 'react'
import Header from './Header'
import Rest from './Rest'
import { PeopleData2 } from '../context/People'

const Page2 = () => { 
const data2 = useContext(PeopleData2)
console.log(data2)
  return (
    <div className='h-screen w-full'>
      <Header/>
     <div className='flex flex-wrap gap-5 px-8 py-1'>
      {data2.map(function(elem , idx){
        return <Rest key={idx} elem={elem}/>
      })}
     </div>  
    </div>
  )
}

export default Page2
