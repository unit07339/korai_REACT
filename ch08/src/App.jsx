import { useState } from "react";
import "./app.css";
import Layout from "./components/Layout";
import TodoHeader from "./components/TodoHeader";
import TodoList from "./components/TodoList";

function App() {
    // const [lastId, setLastId] = useState(1);
    // const [todos, setTodos] = useState([]); 두 개를 하나로 묶은게 아래

    const [disabled, setDisabled] = useState(false);
    const [todoObj, setTodoObj] = useState({
        lastId: 0,
        todos: [],
    });

    console.log(todoObj);

    
    return <Layout>
        <TodoHeader setTodoObj={setTodoObj} disabled={disabled} />
        <TodoList todoObj={todoObj} setTodoObj={setTodoObj} setDisabled={setDisabled} />
    </Layout>
}

export default App;