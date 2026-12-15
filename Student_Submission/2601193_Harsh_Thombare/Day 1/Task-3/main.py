from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

class input_format(BaseModel):
    num1: int
    num2: int

@app.post("/add")
def addition(data: input_format):
    return {"result": data.num1 + data.num2}

@app.post("/sub")
def subtraction(data: input_format):
    return {"result": data.num1 - data.num2}

@app.post("/mul")
def multiplication(data: input_format):
    return {"result": data.num1 * data.num2}

@app.post("/div")
def division(data: input_format):
    return {"result": data.num1 / data.num2}