import './App.css'
import {RegexExample, Task} from "./RegexExample";


function App() {

  const testTask: Task = {
    title: 'Eat a banana',
    description: 'a yellow fruit',
  }

  return (
    <div>
      <RegexExample {...testTask}/>
    </div>
  )
}

export default App
