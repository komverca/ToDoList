import TodoList from './components/todoList/todoList.jsx'

import './App.css'

function App() {

  return (
    <div>
      <TodoList name="Home"></TodoList>
      <TodoList name="Social life"></TodoList>
      <TodoList name="Work"></TodoList>
    </div>
  )
}

export default App
