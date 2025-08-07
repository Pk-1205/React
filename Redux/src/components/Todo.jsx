import { useSelector } from "react-redux"
import AddForm from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../features/todo/todoSlice";


export default function Todo(){
  const todos=  useSelector((state => state.todos));
  console.log(todos);
  const dispatch = useDispatch();
  const clickDelete = (id) =>{
    console.log("deleted");
    dispatch(deleteTodo(id));
  }
    return(
        <>
        <AddForm/>
        <h2>Todos</h2>
        <ul>
            {todos.map((todo)=>(
                <li key={todo.id}>{todo.task}
                <button onClick={()=> clickDelete(todo.id)}>Delete</button>
                </li>
            ))}
        </ul>
        </>
    )

}