import { useState } from "react";
import {
  useAppDispatch,
  useAppSelector,
} from "../../redux-toolkit/hooks/rtkHooks";
import {
  decrement,
  increment,
  reset,
} from "../../redux-toolkit/slices/counterSlice";
import { fetchTodos } from "../../redux-toolkit/slices/fetchTodos/fetchTodosSlice";

export const Component2 = () => {
  // classic redux way
  // const count = useSelector((state: any) => state.count.count);
  // const dispatch = useDispatch();
  

  const count = useAppSelector((state) => state.counter.count);
  const todos = useAppSelector((state) => state.todosSlice.data);
  const dispatch = useAppDispatch();
  return (
    <>
      <div>Component2</div>
      <div>
        <button onClick={() => dispatch(fetchTodos())}>fetchTodos</button>
      </div>
      {todos.length > 0 && (
        <div>
          <ul>
            {todos.map((item) => (
              <li key={item.id}>
                {item.id} - {item.title}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div>Count: {count}</div>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </>
  );
};
