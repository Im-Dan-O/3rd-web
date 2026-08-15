import {useParams} from 'react-router-dom';
const data = {
    person: {
        name: '홍길동',
        description: '앱 개발자'
    },
    pet: {
        name: '진돌이',
        description: '진돗개'
    }
}

function Profile(props) {
    const params = useParams()
    const profile = data[params.animal]
    const age = params.age;

    return (
        <div>
            {profile? (
                <div>
                    <h2>이름 : {profile.name}</h2>
                    <p>소개 : {profile.description} </p>
                    <p>나이 : {age}</p>
                </div>
            ) : (
                <p>존재하지 않는 프로필입니다.</p>
            )}
        </div>
    );
}

export default Profile;