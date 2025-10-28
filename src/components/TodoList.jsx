import React from 'react'
import TodoItem from './TodoItem'
import cl from './TodoList.module.css'
const TodoList = ({todos, filteredTodos, completeTodo, deleteTodo, startEditTodo, saveEditTodo}) => {
  return (
    <ul className={cl.todo__list}> 
          {filteredTodos.map((todo) => {
            return(
              <TodoItem key={todo.id} todo={todo} completeTodo={completeTodo} deleteTodo={deleteTodo} startEditTodo={startEditTodo} saveEditTodo={saveEditTodo}>{todo.title}</TodoItem>   
             )
          })}
        </ul>
  )
}

export default TodoList