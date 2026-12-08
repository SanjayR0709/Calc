 function AppendNumber(num) {
    document.getElementById("t1").value += num;
}

function AppendOperator(op) {
    document.getElementById("t1").value += op;
}

function START() {
    document.getElementById("t1").value = "";
}

function Calculate() {
    let result = eval(document.getElementById("t1").value);
    document.getElementById("t1").value = result;
}