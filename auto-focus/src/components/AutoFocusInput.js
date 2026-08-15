import {useRef, forwardRef, useState, useImperativeHandle} from 'react';

// const AutoFocusInput = forwardRef(
//     (props, ref) => {
    
//     return (
//         <div>
//             <label htmlFor='id-input'>아이디 : </label>
//             <input ref={ref} 
//             id='id-input' 
//             type='text' 
//             placeholder='여기에 아이디를 입력하세요'
//             style={{ padding: '8px', border: '1px solid #lightgray'}}/>

//             <br/>

//             <label htmlFor='pw-input'>암호 : </label>
//             <input 
//             id='pw-input' 
//             type='password' 
//             placeholder='여기에 암호를 입력하세요'
//             style={{ padding: '8px', border: '1px solid #lightgray'}}/>
//         </div>
//     );
//     }
// )

export const CustomInput = forwardRef((props, ref) => {
    const internalRef = useRef(null);
    const [value, setValue] = useState("");

    useImperativeHandle(ref, ()=>{
        return ({
        focusInput: () => {
            internalRef.current.focus();
        },
        resetInput: () => {
            internalRef.current.value = "";
            setValue(internalRef.current.value)
        },
        getValue: () => {
            return value;
        }
    })}, [])
    
    return (
        <div>
            <label htmlFor='id-input'>아이디 : </label>
            <input ref={internalRef} 
            id='id-input' 
            type='text' 
            placeholder='여기에 아이디를 입력하세요'
            style={{ padding: '8px', border: '1px solid #lightgray'}}/>

            <br/>

            <label htmlFor='pw-input'>암호 : </label>
            <input 
            id='pw-input' 
            type='password' 
            placeholder='여기에 암호를 입력하세요'
            style={{ padding: '8px', border: '1px solid #lightgray'}}/>
        </div>
    );
}
)

//export default AutoFocusInput;

export default CustomInput;