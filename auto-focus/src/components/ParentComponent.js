import {useEffect, useRef} from 'react';
import CustomInput from './AutoFocusInput';

function ParentComponent(props) {
    const childInputRef = useRef(null);
    const handleFocus = () => {
        if(childInputRef.current) {
            childInputRef.current.focusInput();
        }
    };
    const handleReset = () => {
        if(childInputRef.current) {
            childInputRef.current.resetInput();
        }
    };
    useEffect(() => {
        console.log("Element: ", childInputRef.current)
        console.log("Element Value: ", childInputRef.current.value)
        console.log("Element Type: ", childInputRef.current.constructor.name)
    }, [])

    return (
        <div>
            <CustomInput name='이순신' ref={childInputRef}/>
            <button onClick={handleFocus}>포커스 전달</button>
            <button onClick={handleReset}>아이디 리셋</button>
        </div>
    );
}

export default ParentComponent;