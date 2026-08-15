import useMyToggle from './MyToggle';
import {useState} from 'react';
import './App.css';

function App() {
  const [isOn, setIsOn] = useMyToggle(false)


  return (
    <div className="App">
      <h1>전원이 {isOn ? "켜졌습니다." : "꺼졌습니다."} </h1>
      <button onClick={setIsOn}>전원 토글</button>
    </div>
  );
}

export default App;
