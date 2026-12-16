import { createContext, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Service from './components/Service'
import Crud from './components/Crud'
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import NavbarCom from './components/NavbarCom'
import NotFound from './components/NotFound'

export let Usercontext=createContext()
function App() {
  const [count,setCount]=useState(0)
  const [data,setData]=useState({name:"ruthis",age:22})
 
  function handleIncrease(){
    setCount(count + 1)
  }
  function handleDecrease(){
    setCount(count - 1)
  }
  function handleReset(){
    setCount(0)
  }
  // if (count==10){
  //   message="you got 50% offer"
  // }
  // else if(count<10){
  //   message="When you reach 10 you got upto 40% to 60%"
  // }
  // else if(count>10 && count<20){
  //   message="When you reach 20 you got upto 50% to 80%"
  // }
  // else if(count==20){
  //   message="You got 60% offer"
  // }
  // else{
  //   setCount(0)
  // }

  // for loop
  // let message=""
  // for(let i=1;i<=count;i++){
  //   if (count===10){
  //     message="You got 50% offer"
  //   }
  //   else if(count===20){
  //     message="You got 60% offer"
  //   }
  //   else if(count<10){
  //     message="Reach 10 get upto 50% to 70% offer"
  //   }
  //   else if (count>=11){
  //     message="Reach 20 get upto 60% to 80% offer"
  //   }
  //   else{
  //     setCount(0)
  //   }
  // }

  // switch case
  // let message=""
  // switch(count){
  //   case 10:
  //     message="You got 40% offer"
  //     break;
    
  //   case 20:
  //     message="You got 60% offer"
  //     break;
    
  //   default:
  //     message="Reach 10 or 20 to get offer"
  // }
  
  //while loop

  let message=""
  let i=1
  while(i<=count){
    if (i===10){
      message="You got 40% offer"
    }
    else if(i===20){
      message="You got 60% offer"
    }
    else if(i<10){
      message="Reach 10 get upto 30% to 50% offer"
    }
    else if(i>=11){
      message="Reach 20 get upto 50% to 70% offer"
    }
    else{
      setCount(0)
    }
    i++
  }


  return (
    <>
    {/* <h1>Count :{count}</h1>
    <button className='btn btn-primary fs-5 mx-2' onClick={handleIncrease}>Increase</button>
    <button className='btn btn-secondary fs-5 mx-2' onClick={handleDecrease}>Decrease</button>
    <button className='btn btn-danger fs-5 mx-2' onClick={handleReset}>Reset</button>
    <h1>{message}</h1>
    <Crud/> */}
    <Usercontext provider value={data}>
    <BrowserRouter>
    <NavbarCom/>
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/service' element={<Service sendData={data}/>} />
      <Route path='/contact' element={<Contact/>}/>
      <Route path='*' element={<NotFound/>}/>
    </Routes>
    </BrowserRouter>
    </Usercontext>
    </>
  )
}

export default App
