from fastapi import FastAPI, Form, Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates

app = FastAPI()

templaes = Jinja2Templates(directory='template')

@app.get('/', response_class=HTMLResponse)
def read_root(request: Request):
    return templates.TemplateResponse(
        "index.html",         
        {"request": request}    
    )

@app.post("/result", response_class=HTMLResponse)
def post_result(    
    request: Request,     
    content: str = Form(...)
):
    return templates.TemplateResponse(        
        "result.html",         
        {"request": request, 
         "content": content}    
    )