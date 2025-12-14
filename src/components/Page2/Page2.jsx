import React from 'react'
import Header from './Header'
import Rest from './Rest'

const Page2 = (props) => {
  return (
    <div className='h-screen w-full'>
      <Header/>
     <div className='flex flex-wrap gap-5 px-8 py-1'>
      {props.users.map(function(elem){
       return <Rest text={elem.text}/>
      })}
     </div>  
    </div>
  )
}

export default Page2
