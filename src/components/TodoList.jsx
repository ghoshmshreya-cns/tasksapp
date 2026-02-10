import React from 'react'

const TodoList = ({ todo, deleteTodo }) => {
    return (
        <div className='flex  justify-center flex-col  text-black p-4 max-w-[400px] mx-auto rounded'>{
            todo.map((item) => {
                return <div key={item.id} className=" border-[4px] border-blue-500 text-black p-2 m-2 rounded shadow flex justify-between items-center"><span className='flex flex-wrap overflow-x-auto block whitespace-nowrap me-2'>{item.title}<br></br>{item.description}</span>
                    <div className='flex gap-3'>

                        <button onClick={() => deleteTodo(item.id)} className='border bg-orange-500 text-black p-3 rounded'>Del</button>
                    </div>
                </div>
            })
        }</div>
    )
}

export default TodoList