import { useState, useRef } from 'react';

function Component(props) {
const [count, setCount] = useState(0)
const countRef = useRef(0)
let localCount = 0;
const handleCount = () => {
    setCount(count+1)
    console.log("카운트 출력", count)
}
const handleCountref = () => {
    countRef.current += 1;
    console.log("count", countRef.current)
}

    return (
        <div>
            <p>
                <div> 카운트: {count} </div>
                <div>Ref 카운트: {countRef.current}</div>
                <div>로컬 카운트: {localCount} </div>
                <button onClick={handleCount}>1 증가</button>
                <br />
                <button onClick={handleCountref}>Ref 1 증가 </button>
                <button onClick={()=>{
                    localCount = localCount+1;
                    console.log("로컬 카운트", localCount);
                    }}>로컬 1 증가</button>
            </p>
        </div>
    );
}

export default Component;