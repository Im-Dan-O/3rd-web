import {useState,useCallback, useEffect} from 'react';

function ParentComponent() {
    const [count, setCount] =useState(0)
    const handleCount = useCallback(() => {
        setCount(prev => prev + 1)
    } , [])

    useEffect(() => console.log(count))

    return (
        <div>
            카운트: {count}
            <button onClick={handleCount}>증가</button>
            <ChildComponent handler = {handleCount} />
        </div>
    );
}

function ChildComponent({handler}){
    return (
        <div>
            <button onClick={handler}> +1 </button>
        </div>
    )
}

export default ParentComponent;