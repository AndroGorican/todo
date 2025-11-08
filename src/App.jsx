import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import Input from './assets/components/Input';
import TodoList from './assets/components/TodoList';

function App() {


  const [inputItem, setInputItem] = useState([]);

useEffect(() => {

console.log(inputItem);


}, [inputItem]) 
  


  return (
    <>
    <div className='container mx-auto px-6'>
      <h1 className="uppercase text-center py-[30px] text-[40px] text-green-700 font-extrabold">Todo App</h1>
 <ToastContainer />
    
   
      <div className="flex justify-center items-center"> 
 
  <Input inputItem = {inputItem} setInputItem = {setInputItem}/>
  
    </div>
     <TodoList inputItem = {inputItem} setInputItem = {setInputItem}/>
      </div>
    </>
  )
}

export default App
