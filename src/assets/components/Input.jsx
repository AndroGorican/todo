import { useState } from "react";
import {toast} from 'react-toastify';

function Input({inputItem, setInputItem}){

    const [trenutniInput, setTrenutniInput] = useState('')

    function handelInput(e){

        setTrenutniInput(e.target.value) 
        // console.log(e.target.value)


    }

    function handleTodo() {
        if(trenutniInput == '')
            {console.log("unesi task")
                toast.warn("unesi task");
              
        
        }else{ console.log(trenutniInput);
        setInputItem([...inputItem, {ime:trenutniInput,
                                        id: new Date().getTime()
        }]);
         setTrenutniInput('');
        toast.success('uspjesno dodan task');

            
        }
     
    }

    return (

        <div className="flex gap-[20px]">
            <input type="text" 
            placeholder="unesi neke" 
            className="text-center rounded-xl border-2 outline-none"
            onChange={handelInput}
            value={trenutniInput}
    
                        
            ></input>
            <button className="py-[10px] px-[20px] bg-green-700 rounded-xl text-white"

            onClick={handleTodo}
            
            
            >unesi</button>
        
            </div>
    )
}

export default Input;