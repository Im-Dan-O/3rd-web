import React from 'react';
import "../css/Login.css"
import axios from "axios"
import { Cookies } from 'react-cookie'

function Login(props) {
    function loginHandler(e) {
        e.preventDefault();
        const cookie = new Cookies();
        const id = e.target.id.value;
        const password = e.target.password.value;

        axios.post('http://localhost:8000/login', {id, password})
            //성공
            .then(res => {
                console.log(res.data.success);
                cookie.set("token", res.data.token);

                //화면 갱신
                window.location.reload();
            })

            //실패
            .catch(err => {alert("로그인 에러 : 아이디 또는 암호가 틀렸습니다.")})
    }

    return (
        <div className='login'>
            <form onSubmit={loginHandler}>
                <label for='id'>아이디 : </label>
                <input type='text' id='id' name='id'></input>
                <br/>
                <label for='password'>비밀번호 : </label>
                <input type='password'id='password' name='password'></input>
                <br/>
                <button type='submit'>로그인</button>
            </form>
        </div>
    );
}

export default Login;