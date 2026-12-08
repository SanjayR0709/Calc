# Ex.06 Design of a Standard Calculator
## Date: 08-12-2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
Html code:

<html>
    <head>
        <title>CALCULATOR </title>
        <link href="san.css" rel="stylesheet">
        <script src="san.js"></script>
    </head>
   <body>
    <center>
        <h1>SANJAY R</h1>
         <h2>26009894</h2>
    <h1>MY CALCULATOR</h1>
    <div class="container">
    <input type="text" id="t1" disabled>
    <br><br>
    <button class="START" onclick="START()">AC</button>
    <button onclick="AppendNumber('1')">1</button>
    <button onclick="AppendNumber('2')">2</button>
    <button onclick="AppendOperator('*')">*</button>
    <br><br>
    <button onclick="AppendNumber('3')">3</button>
    <button onclick="AppendNumber('4')">4</button>
    <button onclick="AppendNumber('5')">5</button>
    <button onclick="AppendOperator('+')">+</button>
    <br><br>
    <button onclick="AppendNumber('6')">6</button>
    <button onclick="AppendNumber('7')">7</button>
    <button onclick="AppendNumber('8')">8</button>
    <button onclick="AppendOperator('-')">-</button>
    <br><br>
    <button onclick="AppendNumber('9')">9</button>
    <button onclick="AppendNumber('0')">0</button>
    <button onclick="Calculate()">=</button>
    <button onclick="AppendOperator('/')">/</button>
    

    </div>
    </center>
   </body> 
</html>





```
```
CSS code:
body {
    background-color: #70b8f0;

    margin: 0;
    padding: 0;
    text-align: center;
}


h1 {
    color: #0e0f0f;
    font-size: 40px;
    margin-top: 40px;
    margin-bottom: 25px;
}


.container {
    background-color: #052e45;
    width: 300px;
    margin: 20px auto;
    padding: 25px 15px;
    border-radius: 15px;
    
}


#t1 {
    width: 250px;
    height: 45px;
    margin-bottom: 20px;
    padding: 5px;
    font-size: 24px;
    text-align: right;
    border-radius: 8px;
    background-color: #90c2f8;
    color: #03183d;
}


button {
    width: 55px;
    height: 48px;
    margin: 5px;
    font-size: 20px;
    font-weight: bold;
    color: white;
    background-color: #527da8;
   
}


```
```
Jawa Code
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
```
## OUTPUT:

![alt text](image.png)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
