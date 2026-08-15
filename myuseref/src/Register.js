import {useRef} from 'react';

function Register(props) {
    const nameRef = useRef()
    const handleName = () => {
        console.log("nameRef: ", nameRef.current.value)
        if(nameRef.current.value.length <= 3)
        nameRef.current.focus()
        else alert("입력 글자를 3자 이하로 쓰세요")
    }

    return (
        <div>
            <input ref={nameRef} onChange={handleName} placeholder="이름을 입력하세요"/>
            <button onClick={handleName}>입력포커스</button>
        </div>
    );
}

export default Register;