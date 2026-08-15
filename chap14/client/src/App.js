import './App.css';
import Login from './components/Login';
import { Cookies } from 'react-cookie';

function App() {
  const cookie = new Cookies();
  //쿠키에서 토큰 가져오기
  const token = cookie.get('token') //undefined, fake-token-jwt-for-test01

  function removeToken() {
    cookie.remove('token');
    window.location.reload()
  }

  return (
    <div className="App">
        {token? <>
          <h1>로그인 성공하였습니다.</h1>
          <br/>
          <button onClick={removeToken}>로그아웃</button>
          </>
        : <Login/>} 
    </div>
  );
}

export default App;
