import React, { useState, useEffect } from 'react'
import Header from '../components/Header'
import TodoForm from '../components/TodoForm'
import TodoList from '../components/TodoList'
import DeleteModal from '../components/DeleteModal'

const Home = () => {



  function handleTodo(inputVal, desVal) {

    const title = inputVal.trim()
    if (!title) return

    const isDuplicate = todo.some(
      (item) => item.title.toLowerCase() === title.toLowerCase()
    )

    if (isDuplicate) {
      alert('This title already exists')
      return
    }



    setTodo([...todo, {
      id: Date.now(), title: inputVal,
      description: desVal, complete: false
    }])



  }

  //for delete

  const [showDelModal, setShowDelModal] = useState(false)
  const [todoToDelete, setTodoTodelete] = useState(null)

  const handleDelete = (id) => {
    console.log(id)
    setShowDelModal(true)
    setTodoTodelete(id)
  }

  const onCancel = () => {
    setShowDelModal(false)
    setTodoTodelete(null)
  }

  const onConfirm = () => {
    setTodo(todo.filter((item) => item.id !== todoToDelete))
    setShowDelModal(false)
    setTodoTodelete(null)
  }



  const [todo, setTodo] = useState(() => {
    const storeName = localStorage.getItem('todolist');
    return storeName ? JSON.parse(storeName) : [];
  })

  useEffect(() => {
    localStorage.setItem('todolist', JSON.stringify(todo));
  }, [todo]);





  return (
    <div>
      <Header />
      <TodoForm handleTodo={handleTodo} />
      <TodoList todo={todo} deleteTodo={handleDelete} />


      {showDelModal && (<DeleteModal onConfirm={onConfirm} onCancel={onCancel} />)}




    </div>
  )
}

export default Home