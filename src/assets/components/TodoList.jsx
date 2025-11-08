import { IoTrashBin } from "react-icons/io5";
import { toast } from "react-toastify";
function TodoList({inputItem, setInputItem}) {
    
    function removeTodo(id){
        console.log(id);

        let removeTodo = inputItem.filter((input) => input.id !== id)
        setInputItem(removeTodo);
    
    }
    return (
<div> 
    {inputItem.length > 0 ? (inputItem.map((input) => {


       return ( <div key={input.id}  className="container mx-auto flex justify-between focus-within:shadow-lg bg-green-800 w-[50%] items-center 
       rounded-lg text-white mt-[50px] text-center px-[20px] py-[10px]"> 
       <h2> {input.ime}</h2>
        <IoTrashBin className="text-red-400 cursor-pointer" size={32} onClick={() => removeTodo(input.id)}
            />
       </div>
      
    );  
    })
) : ( <h2 className="flex- justify-center text-center text-red-400 uppercase font-bold my-[30px] ">nemas taska za dns</h2>
    
 )}

        </div>
    );
}
export default TodoList;