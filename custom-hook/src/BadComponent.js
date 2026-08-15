import {useState, useEffect} from 'react';

function BadComponent(props) {
    const [state, setState] = useState("")

    
    useEffect(() => {
        if(state == ''){    

        }
    },[state])
    
    return (
        <div>
            
        </div>
    );
}

export default BadComponent;