import {useState} from 'react';
import "../styles/todostyle.css"

function TodoList() {
    const [todo, setTodo] = useState('')
    const [todos, setTodos] = useState([])
    const onChangeInput = (e) =>{
        setTodo(e.target.value);
    }
    const onSubmit = (e) =>{
        e.preventDefault();
        const cleanTodo = todo.trim();
        if(cleanTodo !== '') {
            setTodos((prev) => [...prev, cleanTodo]);
            setTodo("");
        }
    }
    const onRemove = (index) => {
        const newTodos = todos.filter((_, idx) => index !== idx)
        setTodos(newTodos);
    }

    return (
        <>
            <h2 className='title'>Todo List</h2>
            <form className='form' onSubmit={onSubmit}>
                <input className='todo-input' id='todo' type='text' value={todo} onChange={onChangeInput}/>
                <button id='addBtn' type='submit'>할일 추가</button>
            </form>
            <div className='todo-box' id='todo'>
                {todos.map(
                    (item, index)=> (
                    <lable className='new-todo' key={index}>
                        {item} <button onClick={() => onRemove(index)}>삭제</button></lable>
                    )
                )}
            </div>
        </>
    );
}

export default TodoList;