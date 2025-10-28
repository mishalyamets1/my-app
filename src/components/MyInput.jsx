import React from 'react'
import MyButton from './MyButton'
import cl from './MyInput.module.css'
const MyInput = (props) => {
  return (
    
    <input className={cl.todo__input} {...props} />
     
  )
}

export default MyInput