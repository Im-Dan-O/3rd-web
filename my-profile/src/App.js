import logo from "./logo.svg";
import "./App.css";
import About from "./About";

function App() {
  const myName = "김민경";
  const myAge = 22;
  const headerStyle = {
    backgroundColor: "lightblue",
    padding: "20px",
    textAlign: "left",
    borderBottom: "2px solid navy",
    fontFamily: "Arial,sans-serif",
    color: "darkblue",
  };
  return (
    <div className="App">
      <header>
        <h1>안녕하세요! 저는 {myName}입니다</h1>
        <p>나이 : {myAge}세</p>
      </header>
      <About />
    </div>
  );
}

export default App;
