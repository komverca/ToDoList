import { ACTIONS } from "../Actions.jsx";
import './todoItem.css'


function TodoItem({todo, dispatch}){

    return(
        <div>
            <span style={{color: todo.complete ? '#08721a' : '#ce0a0a'}}>{todo.name}</span>
            <button onClick={() => dispatch({ type: ACTIONS.TOGGLE_TODO, payload: {id:todo.id}})}>Done</button>
            <button onClick={() => dispatch({ type: ACTIONS.DELETE_TODO, payload: {id:todo.id}})}>Delete</button>
        </div>
    );
}

export default TodoItem;

