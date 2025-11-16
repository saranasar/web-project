// Question 1
document.getElementById("q1_btn").onclick = function () {
    alert("Hello, World!");
};

// Question 2
function press(val) {
    document.getElementById("calc_display").value += val;
}
function calculate() {
    let exp = document.getElementById("calc_display").value;
    document.getElementById("calc_display").value = eval(exp);
}
function clearDisplay() {
    document.getElementById("calc_display").value = "";
}

// Question 3
document.getElementById("todo_add").onclick = function () {
    let task = document.getElementById("todo_input").value;
    if (task !== "") {
        let li = document.createElement("li");
        li.textContent = task;
        document.getElementById("todo_list").appendChild(li);
        document.getElementById("todo_input").value = "";
    }
};

// Question 4
document.getElementById("rand_btn").onclick = function () {
    let num = Math.floor(Math.random() * 100) + 1;
    document.getElementById("rand_output").textContent = num;
};

// Question 5
document.getElementById("temp_convert").onclick = function () {
    let c = document.getElementById("cel").value;
    let f = document.getElementById("far").value;

    if (c !== "") {
        document.getElementById("far").value = (c * 9/5) + 32;
    }
    if (f !== "") {
        document.getElementById("cel").value = (f - 32) * 5/9;
    }
};

// Question 6
document.getElementById("pal_btn").onclick = function () {
    let txt = document.getElementById("pal_input").value.toLowerCase().replace(/ /g, "");
    let rev = txt.split("").reverse().join("");

    if (txt === rev) {
        document.getElementById("pal_result").textContent = "It is a palindrome!";
    } else {
        document.getElementById("pal_result").textContent = "Not a palindrome.";
    }
};

// Question 7
let count = 0;
let interval;

document.getElementById("start_timer").onclick = function () {
    interval = setInterval(() => {
        count++;
        document.getElementById("timer").textContent = count;
    }, 1000);
};

document.getElementById("stop_timer").onclick = function () {
    clearInterval(interval);
};

// Question 8
document.getElementById("drop_btn").onclick = function () {
    let selected = document.getElementById("dropdown").value;
    document.getElementById("drop_result").textContent = "Selected: " + selected;
};
