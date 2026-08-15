import React, { useState, useCallback } from 'react';

function MyComponent(props) {
    const [state, setState] = useState(0);
    const handleClick = useCallback(() => {
        setState(prev => prev + 1)
    }, [])
    return (
        <div>
            Count : {state}
            <br/>
            <button onClick={handleClick}>1 증가</button>
        </div>
    );
}

export default MyComponent;