import {useState} from 'react';

function useMyToggle(initvalue = false) {
    const [value, setValue] = useState(initvalue)
    const toggle = () =>{
        setValue(prev => !prev)
    } 

    return [value, toggle];
}

export default useMyToggle;