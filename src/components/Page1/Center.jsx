import React from 'react'

const Center = (props) => {
  return ( 
    <div className='p-5 h-[75vh] flex justify-between'>
      <div className='h-full w-73 bg-blue-950 rounded-4xl overflow-hidden relative'>
        <div className='h-1/2 w-full top-0 left-0 p-4'>
          <h2 className='bg-white rounded-full h-9 w-9 flex justify-center items-center text-2xl font-bold'>{props.id+1}</h2>
          <div>
            <h4 className='text-white font-bold py-3'>{props.elem.name}</h4>
            <div>
              <p className='text-white font-light'>{props.elem.para}</p>
            </div>
          </div>
        </div>
      <div className='h-1/2'>
        <img className='w-full h-full object-fill rounded-t-2xl'src={props.elem.img} alt="" />
      </div>
      </div>
    </div>
  )
}

export default Center
