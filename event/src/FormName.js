import {useState} from 'react';

function FormName(props) {
    const[name, setName] =useState("")
    const handleChange = (e) =>{
        setName(e.target.value);
    }
    return (
        <div>
            <input value={name} onChange={handleChange}/>
            <p>
                <h1>{name}</h1>
                <button onClick={() => alert(name)}>경고</button>
            </p>
        </div>
    );
}

export default FormName;