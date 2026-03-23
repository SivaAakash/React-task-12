import React,{useState} from "react";

function App() {
  
  const [task,setTask] = useState('');
  const [tasks,setTasks] = useState([]);

  function handleClick() {
    setTasks([...task,task]);
    console.log(tasks);
  }
  return(
    <div>
      <h1>TO Do list</h1>
      <input type='text' placeholder='Enter task' onChange={(e)=>setTask(e.target.value)}/>
      <button onclick={handleClick}>Add</button>
      <ul>{tasks.map((item)=><li>{item}</li>)}</ul>
    </div>
  )
}

export default App;

