import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import ProductService from './assets/services/productServices';
import axios from 'axios';
axios.defaults.baseURL="https://dummyjson.com";


function App() {

  useEffect (() => {
    ProductService.getAllProduct()
    .then(res => console.log(res.data.products))
    .catch(err => console.log(err))
     



  },[])


  
  return (
    <>
    <div className='container mx-auto px-6'>
      <h1 className="uppercase text-center py-[30px] text-[40px] text-green-700 font-extrabold">Todo App</h1>

    
   
      <div className="flex justify-center items-center"> 
 
 
  
    </div>
 




  <ToastContainer />
      </div>
      </>
  )
}

export default App
