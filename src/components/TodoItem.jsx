import React, {useState} from 'react'
import MyButton from './MyButton'
import cl from './TodoItem.module.css'
const TodoItem = ({todo,  completeTodo, deleteTodo, children, startEditTodo, saveEditTodo }) => {
const EditTodo = ({todo, saveEditTodo}) => {
  const [value, setValue] = useState(todo.title)

const handleSubmit =(e) => {
  e.preventDefault()
  if (value.trim()) {
    saveEditTodo(todo.id, value)
  }
}
return (
<form onSubmit={handleSubmit} style={{flex: 1}}>
  <input type="text" value={value} autoFocus onChange={(e) => setValue(e.target.value)} onBlur={handleSubmit} style={{maxWidth: '400px', padding: '4px', border: '1px solid blue', borderRadius: 5}}></input>
</form>
)
}
  return (
        <li  className={cl.todo__item}> 
        {todo.editing
        ? <EditTodo todo={todo} saveEditTodo={saveEditTodo}/>
        : <span onDoubleClick={() => startEditTodo(todo.id)} key={todo.id} className={`${cl.todo__text} ${todo.completed ? cl.todo__text_completed : ''}`}>{children}
        </span>
      }
         
        <MyButton onClick={()=> completeTodo(todo.id)}>✔</MyButton>
        <MyButton onClick={()=> deleteTodo(todo.id)}>Удалить</MyButton></li>  
  )
}

export default TodoItem