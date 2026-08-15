import logo from './logo.svg';
import './App.css';
import ParentComponent from './components/ParentComponent';
import LoginModal from './components/LoginModal';
import {useRef} from 'react'

function App() {
  const modalRef = useRef(null);

  return (
    <div className="App">
      <ParentComponent />
      <LoginModal ref={modalRef}/>
      <button onClick={() => {if(modalRef.current) {modalRef.current.openModal()}}}>open</button>
      <button onClick={() => {if(modalRef.current) {modalRef.current.closeModal()}}}>close</button>
    </div>
  );
}

export default App;
