import logo from './logo.svg';
import './App.css';
import {MyContext} from './utills/Context'
import { useState } from 'react';
import HomeComponent from './components/Component';


function App() {
  const [darkMode, setDarkMode] = useState(false)
  const contextValue = {
    value : darkMode,
    setValue : setDarkMode
  }
  return (
    <div className="App">
      <MyContext.Provider value={{darkMode, setDarkMode}}/>
      <HomeComponent/>
    </div>
  );
}

export default App;
