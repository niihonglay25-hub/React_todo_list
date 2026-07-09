import React, {useState}from 'react'

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const addTodo = ()=>{
    if(text.trim()) {
      setTodos([...todos,{id:Date.now(),name:text,completed:false}]);
      setText('')
    }
  };
  return (
    <div className='h-screen flex justify-center items-center bg-gradient-to-r  from-purple-600 to-blue-200'>
      <div className='p-16 bg-yellow-100 rounded-2xl shadow-lg'>
        <h1 className='text-3xl font-bold'>Tik Tok</h1>
        <h1 className='text-3xl font-bold'>TODO LIST❤️</h1>
        <div className='flex mt-5 mb-3'>
          <input type="text" placeholder='Todo...' className='px-3 py-2 border border-blue-500 rounded-l-2xl focus:outline-none focus:ring-1 ring-blue-600'
          onChange={(e) => setText(e.target.value)} value={text}/>
          <button onClick={addTodo} className='px-6 py-2 bg-blue-600 text-white rounded-r-2xl'>Add</button>
        </div>
        <ul className='mb-4'>
          {todos.length > 0 ? (
            todos.map((t) => (
              <li className='flex justify-between items-center border-b border-blue-300 transform hover:scale-105 duration-300 cursor-pointer'>
            <div className='flex gap-5'>
              <input type="Checkbox" />
              <p>{t.name}</p>
            </div>
            <button className='py-2 px-3 bg-red-400 text-white rounded-md cursor-pointer hover:bg-red-500 transition-colors '>Delete</button>
          </li>
            ))
          ) : (
            <p>No task!</p>
          )}
        </ul>
      </div>
    </div>
  )
}

export default App