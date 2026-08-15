import {useState,useReducer}from 'react';

function Counter(props) {
    const [state, dispatch] = useReducer(reducer, {count: 0, name: "kim"})
    return (
        <div>
            
            <h2>Count : {state.count}</h2>
            <h2>Name : {state.name} </h2>
            <input type="text" value={state.name} onChange={(e)=>dispatch({type: "changeName", payload: e.target.value})}/>
            <button onClick={() => dispatch({type: "increase", payload: state.name})}>increament</button>
            <button onClick={() => dispatch({type: "decrease", payload: state.name})}>decreament</button>
        </div>
    );
}

function reducer(state,action) {
    switch(action.type){
        case "increase":
            return {count: state.count + 1, name: action.payload};
        case "decrease" :
            return {count: state.count - 1, name: action.payload};
        case "changeName":
            return {count: state.count, name: action.payload};
        default:
            throw new Error("처리되지 않은 액션입니다",action.type);
    }
}

export default Counter;