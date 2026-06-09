import React, { useState } from 'react'
import { FaPlus } from 'react-icons/fa'


const AddItem = (props) => {

    
  const [newItem, setNewItem] = useState('')


 const handleSubmit = (e) => {
        e.preventDefault()
        if(!newItem) return;
    console.log("newItem")
    props.addItem(newItem)
    setNewItem('')}


    


  return (
    <div className='AddItem1'>
      <form className = "addForm" onSubmit={(e) => handleSubmit(e)}>
        <div className='Label'>
        <label htmlFor="addItem">Add Item</label></div>
        <input className = "Form" type="text"
            autoFocus id = "addItem"
            placeholder='Add Item'
            value = {newItem}
            onChange={(e) => setNewItem(e.target.value)}
            required />
            <button className='Submit' type='submit' aria-label='Add Item'>
               <FaPlus/> 
            </button>
      </form>
    </div>
  )
}

export default AddItem
