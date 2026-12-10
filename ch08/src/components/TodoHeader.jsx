import { useState } from "react";
import "./todoheader.css";

// TodoHeader({todoObj, setTodoObj }) {
function TodoHeader({ setTodoObj, disabled }) {

    const [todoForm, setTodoForm] = useState("");

    const handleTodoFormOnChange = (e) => {
        if (e.target.value.length > 25) {
            return;
        }
        setTodoForm(e.target.value);
    }

    const handleSubmitOnClick = () => {
        // const newId = todoObj.lastId + 1;
        // const newTodo = {
        //     id: newId,
        //     content: todoForm,
        //     isComplete: false,
        // }

        // const newTodos = [...todoObj.todos, newTodo];

        // setTodoObj({
        //     lastId: newId,
        //     todos: newTodos,
        // });


        // setTodoObj({
        //     lastId: todoObj.lastId + 1,
        //     todos: [...todoObj.todos, {
        //         id: todoObj.lastId + 1,
        //         content: todoForm,
        //         isComplete: false,
        //     }],
        // });


        // if (modificationId !== 0) return;


        // 기존 상태를 매개변수로. setter 에서는 매개변수로 가능
        setTodoObj((prev) => ({
            lastId: prev.lastId + 1,
            todos: [...prev.todos, {
                id: prev.lastId + 1,
                content: todoForm,
                isComplete: false,
            }],
        }));
        setTodoForm(""); 
    }

    const handleTodoFormOnEnterKeyDown = (e) => {
        console.log(e);
        if (e.key === "Enter") {
            handleSubmitOnClick();
        }
    }


    return <div className="todo-header">
        <input disabled={disabled} type="text" placeholder="내용을 입력하세요.(최대 25자)" value={todoForm} onChange={handleTodoFormOnChange} onKeyDown={handleTodoFormOnEnterKeyDown} />
        <button disabled={disabled} onClick={handleSubmitOnClick}>추가</button>
    </div>
}

export default TodoHeader;