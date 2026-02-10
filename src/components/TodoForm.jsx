import React, { useState } from 'react'

const TodoForm = ({handleTodo}) => {

  const [inputVal, setIntputval] = useState("")
  const [desVal, setdesval] = useState("")

  const handleSubmit = () => {
    handleTodo(inputVal,desVal)
    setIntputval('')
    setdesval('')
  }






  return (
    <div className='flex gap-[50px] justify-center'>
      <div className='flex flex-col gap-[10px]'>
        <input value={inputVal} type="text" placeholder='Title' className='border p-2 ' onChange={(e)=>setIntputval(e.target.value)} />
        <textarea value={desVal} placeholder="Description" rows={8} cols={30} className="border p-2" onChange={(e)=>setdesval(e.target.value)}/>
      </div>
      <div className='flex items-center'>
        <button className='border p-3' onClick={handleSubmit}>Add</button>
      </div>
    </div>
  )
}

export default TodoForm