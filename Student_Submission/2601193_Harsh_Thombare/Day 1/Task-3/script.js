async function addNumbers() {
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);

    const response = await fetch("http://127.0.0.1:8000/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            num1: num1,
            num2: num2
        })
    });

    const data = await response.json();
    document.getElementById("result").innerText = data.result;
}

async function subNumbers() {
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);

    const response = await fetch("http://127.0.0.1:8000/sub", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            num1: num1,
            num2: num2
        })
    });

    const data = await response.json();
    document.getElementById("result").innerText = data.result;
}

async function mulNumbers() {
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);

    const response = await fetch("http://127.0.0.1:8000/mul", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            num1: num1,
            num2: num2
        })
    });

    const data = await response.json();
    document.getElementById("result").innerText = data.result;
}

async function divNumbers() {
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);

    const response = await fetch("http://127.0.0.1:8000/div", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            num1: num1,
            num2: num2
        })
    });

    const data = await response.json();
    document.getElementById("result").innerText = data.result;
}

// function demo() {
//     const a = Number(document.getElementById("num1").value);
//     const b = Number(document.getElementById("num2").value);
//     console.log(a)
// }
