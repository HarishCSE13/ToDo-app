import React, { useState } from 'react'
import { FaTrashAlt } from "react-icons/fa";
import { FaPlus } from 'react-icons/fa'
import AddItem from './AddItem';
import Searchitem from './Searchitem';



const Content = () => {
   const [items,setItems]=useState(
    [{id:1,
      checked:true,
      item:"Wakeup"
    },
    {id:2,
      checked:false,
      item:"Do Pooja"
    },
    {id:3,
      checked:false,
      item:"Play Cricket"
    }

   ]);

   const[search, setSearch] = useState('')
 



  const handleCheck = (id) => {
  const listItems = items.map((item) =>
    item.id === id
      ? { ...item, checked: !item.checked }
      : item
  );
  setItems(listItems);
  localStorage.setItem("To_do_List", JSON.stringify(listItems))
};


/* 
  const handleDelete = (id) => {
  const listItems = items.map((item) =>
    item.id === id
      ? { ...item, checked : false }
      : item
  );
  setItems(listItems);
}; */

 
const handleDelete = (id) => {
  const listItems = items.filter((item) =>
    item.id !== id);
  setItems(listItems);
   localStorage.setItem("To_do_List", JSON.stringify(listItems))
};




  const addItem = (item) => {
  const id = items.length? items[items.length -1].id + 1 : 1;
  const addNewItem = {id, checked:false, item}
  const listItems = [...items, addNewItem]
  localStorage.setItem("To_do_List", JSON.stringify(listItems))
  setItems(listItems)}

  const filteredItems = items.filter(item => item.item.toLowerCase().includes(search.toLowerCase()));




  return  (
    <main>

      <AddItem 
      addItem= {addItem} />

      <Searchitem 
      
      search={search}
      setSearch = {setSearch}
      />



      {( filteredItems.length)?(
      <ul>

        {filteredItems.map((item)=>
        <li className='Item1' key={item.id}>
          <input className='Box' type="checkbox"
                  onChange={()=>handleCheck(item.id)}
                 checked ={item.checked}
          />
          <label 
            style={(item.checked)?{textDecoration:"line-through"}:null}>{item.item}</label>
          <div className='Button'>
          <FaTrashAlt 
           role = "button"
           tabIndex={0}
           onClick={() => handleDelete(item.id)}
          />
          </div>
        </li>
        
        )}
        

      </ul>
      ):(
        <div className='Empty'>
          <p>YOUR LIST IS EMPTY :(</p>
        </div>
      )}
   </main>
  );
}

export default Content




