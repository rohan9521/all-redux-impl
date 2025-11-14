import { useDispatch, useSelector } from "react-redux";

export const Component2 = () => {
  const count = useSelector((state: any) => state.count.count);
  const dispatch = useDispatch();
  return <>
    <div>Component2</div>
    <div>Count: {count}</div>
    <button onClick={() => dispatch({ type: 'INC', payload: 1 })}>Increment</button>
    <button onClick={() => dispatch({ type: 'DEC', payload: 1 })}>Decrement</button>
    <button onClick={() => dispatch({ type: 'RESET', payload: 0 })}>Reset</button>
  </>;
};
