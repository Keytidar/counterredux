import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { add, sub, reset } from "../store";

const Counter = () => {
  const count = useSelector(s  => s.counter.count);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>{count}</h1>
      <div style={{display:"flex", gap:"0.8rem"}}>
        <button onClick={() => dispatch(add())}>add</button>
        <button onClick={() => dispatch(sub())}>sub</button>
        <button onClick={() => dispatch(reset())}>reset</button>
      </div>
    </div>
  )
}

export default Counter;