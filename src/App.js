import { useState, useEffect, useMemo } from 'react';
import '../src/reset.css' 
import './App.css';
import MyButton from './components/MyButton';
import TodoList from './components/TodoList';
import MyInput from './components/MyInput';

function App() {
  const [todos, setTodos] = useState(() => {
  const saved = localStorage.getItem('todos');
  return saved ? JSON.parse(saved):
  [
    {id: 1, title:" Сгонять в магаз", completed: false, editing: false},
    {id: 2, title:" Покушать", completed: false, editing: false},
    {id: 3, title:" Поучить фронт", completed: false, editing: false},
  ] 
})
  const [searchQuery, setSearchQuery] = useState('')
  const[newTodo, setNewTodo]= useState("")
  const [filter, setFilter] = useState("all")
  const filteredTodos = todos.filter((todo) => {
    if(filter === 'all') return true;
    if (filter ==='active') return !todo.completed
    if (filter ==='completed') return todo.completed
  })
  .filter((todo)=> {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return true
    return todo.title.toLowerCase().includes(q)
  })
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])
  const  addTodo = (e) => {
    e.preventDefault();
    if(newTodo.trim() ===""){
      return;
  }
  const newTask ={
    id:Date.now(), title: newTodo, completed:false
  }
  setTodos([...todos, newTask])
  setNewTodo('')
}
    const deleteTodo = (id) => {
  setTodos(todos.filter((todo) => todo.id !== id))
}
const completeTodo = (id) => {
  setTodos(todos.map((todo)=> {
    if(todo.id === id){
      return {...todo, completed: true}
    }
    return todo;
  }))
}
const startEditTodo = (id) => {
  setTodos(
    todos.map((todo) => {
     return todo.id === id ? {...todo, editing:true} : {...todo, editing: false}
    })
  )
}
const saveEditTodo = (id, newTitle) =>{
  setTodos(
    todos.map((todo)=> {
     return todo.id === id ? {...todo, title:newTitle, editing: false} : todo
    })
  )
}
const totalCount = todos.length
const completedCount = useMemo(()=> 
  todos.filter(t=> t.completed).length,
  [todos]
)
const activeCount = totalCount - completedCount
const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0
  return (
    <div className="App">
      <div className="header_name"><h1>To-do list</h1></div>
      <div className='inputRow'>
        <MyInput type="text" placeholder='Введите название задачи' onChange={(e)=> setNewTodo(e.target.value)} value={newTodo}/> 
        <MyButton onClick={addTodo}>Сохранить</MyButton>
         </div>
        <hr/>
        <h1 className='tasksTitle' style={{fontSize: 36, marginTop: 20}}>Ваши задачи</h1>
        <div class="progressContainer">
        <div className='progressBar'>
          <div className="progressFill" style={{width: `${progress}`+ '%'}}></div>
        </div>
        <span className='progressText'>{Math.round(progress)}%</span>
        </div>
        <div className='filter__btns'>
          <MyButton  onClick = {() => {setFilter('all')}}>Все</MyButton>
          <MyButton  onClick = {()=> {setFilter('active')}}>Активные</MyButton>
          <MyButton  onClick = {() => {setFilter('completed')}}>Выполненные</MyButton> 
        </div>
        <div className='stats'>
              <span> Всего: {totalCount}</span>
              <span> Выполнено: {completedCount}</span>
              <span> Осталось: {activeCount}</span>
        </div>
        <div className='searchContainer'>
          <MyInput placeholder='Поиск' type='text' value={searchQuery} onChange={(e)=> setSearchQuery(e.target.value)}></MyInput>
        </div>
        <hr/>
        {filteredTodos.length !== 0  ? <TodoList todos={todos} completeTodo={completeTodo} deleteTodo={deleteTodo} filteredTodos={filteredTodos} startEditTodo={startEditTodo} saveEditTodo={saveEditTodo}/> :
        <h2>Задач нет</h2>}
        
      
    </div>
  );
}
export default App;
