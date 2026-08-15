import logo from './logo.svg';
import './App.css';
import FormName from './FormName';
import SelectCoffee from './SelectCoffee';
import Popup from './Popup';
import ParentComponent from './Components';
import Timer from './Timer';

function App() {
  return (
    <div className="App">
     <FormName/>
     <SelectCoffee />
     <Popup />
     <ParentComponent/>
     <Timer />
    </div>
  );
}

export default App;
