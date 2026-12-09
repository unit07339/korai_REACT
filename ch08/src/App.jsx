import { useState } from "react";
import "./app.css";
import Layout from "./components/Layout";
import TodoHeader from "./components/TodoHeader";
import TodoList from "./components/TodoList";

function App() {
    // const [lastId, setLastId] = useState(1);
    // const [todos, setTodos] = useState([]); 두 개를 하나로 묶은게 아래
    const [todoObj, setTodoObj] = useState({
        lastId: 0,
        todos: [],
    });

    console.log(todoObj);


    return <Layout>
        <TodoHeader setTodoObj={setTodoObj} />
        <TodoList todoObj={todoObj} setTodoObj={setTodoObj}/>
    </Layout>
}

export default App;