from fastapi import FastAPI, Form, Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates

app = FastAPI()

templates = Jinja2Templates(directory='templates')

members = [
    {'test01': {'email': 'test01@google.com', 'password': '1234'}}
    ]

@app.get('/')
def read_root():
    return ({'message' : '안녕 API'})

@app.get('/register', response_class= HTMLResponse)
async def register_form(request: Request):
    return templates.TemplateResponse(
        'register.html', {'request': request}
    )

@app.post('/register', response_class=HTMLResponse)
async def register_db(request: Request,
                      id: str = Form(...),
                      password: str = Form(...),
                      email: str = Form(...)
                      ):
    for member in members: 
        if id in member:
            return templates.TemplateResponse(
                'register_error.html', {'request': request, 'client_id': id}
            )
    members.append({id: {'email': email, 'password': password}})
    return templates.TemplateResponse(
        'register_success.html', {'request': request, 'client_id': id}
    )

@app.get('/login', response_class=HTMLResponse)
async def login_form(request: Request):
    return templates.TemplateResponse(
        'login.html', {'request': request, 'client_id': id}
    )

@app.post('/login', response_class=HTMLResponse)
async def login_form(request: Request, 
                     id: str = Form(...),
                     password: str = Form(...)):
    for member in members:
        if id in member:
            if member[id]['password'] == password:
                return templates.TemplateResponse(
                    'login_success.html', {'request': request, 'client_id': id}
                )
            else:
                return templates.TemplateResponse(
                    'login_failure.html', {'request': request, 'client_id': id}
                )