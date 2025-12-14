import React from 'react'
import Page1 from './components/Page1/Page1'
import Page2 from './components/Page2/Page2'

const App = () => {
const people=[
  {
    name:"Hi I'm Liya ",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aut, officia?",
    img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    name:"Hi I'm John",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aut, officia?",
    img:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmVzc2lvbmFsfGVufDB8fDB8fHww"
  },
  {
    name:"Hi I'm Olivia ",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aut, officia?",
    img:"https://plus.unsplash.com/premium_photo-1674055047782-76ccc87a1110?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjF8fHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    name:"Hi I'm Mathew",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aut, officia?",
    img:"https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    name:"Hi I'm Sara",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aut, officia?",
    img:"https://images.unsplash.com/photo-1573165850883-9b0e18c44bd2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTA0fHxwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D"
  }
]
const people2=[
  {
    text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, dignissimos!"
  },
  {
    text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, dignissimos!"
  },
  {
    text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, dignissimos!"
  },
  {
    text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, dignissimos!"
  },
  {
    text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, dignissimos!"
  },
  {
    text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, dignissimos!"
  },
  {
    text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, dignissimos!"
  }
]  
  return (
    <div>
     <Page1 users={people}/>
     <Page2 users={people2}/>
    </div>
  )
}
export default App