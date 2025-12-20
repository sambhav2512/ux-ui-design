import React from 'react'

const Rest = (props) => {
  return (
      <div className='w-65 h-43 bg-blue-950 rounded-3xl p-3 flex flex-col gap-9'>
        <div>
        <h2 className='text-3xl bg-white rounded-full w-9 h-9 items-center flex justify-center'>↗</h2>
        </div>
        <div>
            <h3 className='font-light text-white'>{props.elem.text}</h3>
        </div> 
      </div>
  )
}

export default Rest
