import { useState } from "react";
import "./todolist.css";
import { FaPen, FaTrash, FaCheck } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";

function TodoList({ todoObj, setTodoObj }) {
    const [mode, setMode] = useState("readOnly");
     
    const handleCompleteOnChange = (e, todoId) => {
        setTodoObj((prev) => ({
            ...prev,
            todos: prev.todos.map(todo => {
                if (todo.id === todoId) {
                    return {
                        ...todo,
                        isComplete: e.target.checked,
                    }
                }
                return todo;
            }),
        }));
    }

    return <ul className="todo-list">
        {
            todoObj.todos.map(todo => (
        <li key={todo.id}>
            {mode === "readOnly"
                ? <label>
                    <input type="checkbox" checked={todo.isComplete} onChange={(e) => handleCompleteOnChange(e, todo.id)}/>
                    <p>{todo.content}</p>
                    <div>
                        <button><FaPen /></button>
                        <button><FaTrash /></button>
                    </div>
                </label>
                : <label>
                    <input type="text" />
                    <div className="confirm-buttons">
                        <button><FaCheck /></button>
                        <button><IoCloseSharp /></button>
                    </div>
                </label>}
        </li>
            ))
        }
    </ul>
}

export default TodoList;