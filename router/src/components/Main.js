import {Link} from 'react-router-dom';

export default function Main() {
    return (
        <div>
            <>
            <h2>메인 영역</h2>
            <ul>
                <li><Link to="/product/1?brand=galaxy&year=25#asdasd&value=123"
                state={'loggedIn'}> 1번 상품 상세 페이지 </Link> </li>
                <li><Link to="/product/2"> 2번 상품 </Link> </li>
            </ul>
            </>
            <ol>
                <Link to='profile/person/29'><li>홍길동 프로필</li></Link>
                <Link to='profile/pet/10'><li>진돌이 프로필</li></Link>
            </ol>
        </div>
    )
}