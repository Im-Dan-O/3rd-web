
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware #CORS 오류 해결을 위한 미들웨어 import

class User(BaseModel):
    id: str
    email: str
    password: str

class Login(BaseModel):
    id: str
    password: str

#딕셔너리{'키,'벨류}
members = {}

app = FastAPI()

#CORS : 허용할 Origin 설정 
origins = [
    "http://localhost:3000"
]

#CORS : 미들웨어 추가(Access-Control-Allow-Origin,Methods,Headers,Credentials)
app.add_middleware(
    CORSMiddleware,
    allow_origins = origins,
    allow_credentials = True,
    allow_methods = ["*"], #GET, POST, OPTIONS, PUT ...
    allow_headers = ["*"] #HTTP/1.1, HTTP/2
)

@app.get('/')
def read_root() :
    return {'massege': '안녕 FastAIP!'}

#회원 가입(jason)
@app.post('/register')
def register(user: User) :
    id=user.id
    email = user.email 
    password = user.password
    if  id in members:
        return {'error':'이미 존재하는 아이디입니다.'}
    members[id] = {'email': email, 'password': password}
    print(members)
    return members[id]

#로그인
@app.post('/login')
def login(user: Login):
    id,password = user.id, user.password

    if id not in members or members[id]["password"] != password:
        #return {'error': "존재하지 않는 아이디 또는 암호가 틀립니다."}
        raise HTTPException(
            status_code=400,
            detail='아이디 또는 비밀번호가 틀렸습니다.'
        )
    else:
        return {'success': '로그인 성공', 'token' : "fake-jwt-token-for-"+id}