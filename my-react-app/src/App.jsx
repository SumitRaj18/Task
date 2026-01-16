import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const studyPlans=[
    {id:1,title:'Math Revision',subject:'Algebra',duration:'2h',priority:'High',progress:75},
    {id:2,title:'Physics Quiz',subject:'Mechanics',duration:'1h 30m',priority:'Medium',progress:40},
    {id:3,title:'Chemistry Notes',subject:'Organic',duration:'3h',priority:'Low',progress:90},
  ]
  

   const colorChange=(item)=>{
    if (item.priority=='High') {
       return 'red'
    }
    else if (item.priority=='Medium') {
      return 'yellow'
    }
    else{
      return 'green'
    }
   }

  
  return (
    <>
     <div>
      <h1>Study Plans</h1>
      <div style={{display:'flex',gap:'30px'}}>

        {
          studyPlans.map((item)=>{
            return(
              <div key={item.id} className='card-items' >
                <h2 id='card'>{item.title}</h2>
                <h2 id='card'>Subject: {item.subject}</h2>
                <h4 id='card'>Duration: {item.duration}</h4>
                <div style={{display:'flex',alignContent:'center',justifyContent:'center'}}>
             <h4> Priority:  </h4>  <h4 id='card' style={{color:`${colorChange(item)}`}}> {item.priority}</h4>
               </div> 
                <h4 id='card'>Progress: {item.progress}</h4> 
              </div>
            )
          })
        }
      </div>
     </div>
    </>
  )
}

export default App
