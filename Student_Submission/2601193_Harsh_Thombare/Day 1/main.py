from fastapi import FastAPI

app = FastAPI()

@app.get("/greet")
def test():
    return {
        "message": "Server is running"
            }

@app.get("/health")
def health_check():
    return {
        "message": "health is fine"
            }
@app.post("/greet")
def demo(a: int, b: int):
    return {
        "result": a+b
            }
