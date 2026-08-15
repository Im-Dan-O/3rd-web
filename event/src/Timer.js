import {useState, useEffect} from 'react';

function Timer() {
    const [count, setCount] = useState(0)

    useEffect( ()=>{
        const timer = setTimeout(() => setCount(count+1) ,1000)
    } , [count])

    return (
        <div>
            타이머: {count}
        </div>
    );
}

export default Timer;