import {Link, Outlet, useNavigate} from 'react-router-dom';

export default function Main() {
    const navigate = useNavigate()
    const prev = () => {
        navigate(-1)
    }
    const next = () => {
        navigate(1)
    }
    const goto1 = () => {
        navigate('/product/1')
    }

    return (
        <div>
            <>
            <h2>메인 영역</h2>
            <ul>
                <li><Link to="/product/1?brand=galaxy&yeat=2#asdasd&value=123"
                state={'loggedIn'}> 1번 상품 상세 페이지 </Link> </li>
                <li><Link to="/product/2"> 2번 상품 </Link> </li>
            </ul>
            <button onClick={prev}>이전 페이지 이동</button>
            <button onClick={next}>다음 페이지 이동</button>
            <button onClick={goto1}>1번 상세 페이지 이동</button>
            <Outlet/>
            </>
        </div>
    )
}