// ===== T3 =====
function filterList() {
    const filter = document.getElementById("search").value.toUpperCase();
    const list = document.getElementById("my-list").getElementsByTagName("li");

    for (let i = 0; i < list.length; i++) {
        const text = list[i].textContent;
        list[i].style.display =
            text.toUpperCase().indexOf(filter) > -1 ? "" : "none";
    }
}


// ===== T7 =====
function sumArray() {
    const numbers = [1,5,10,2];
    const sum = numbers.reduce((a,b)=>a+b,0);
    document.getElementById("sum-output").textContent = sum;
}


// ===== T8 =====
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ?
        `rgb(${parseInt(result[1],16)}, ${parseInt(result[2],16)}, ${parseInt(result[3],16)})`
        : null;
}

function convertHex() {
    const hex = document.getElementById("hexInput").value;
    document.getElementById("rgbResult").textContent = hexToRgb(hex);
}


// ===== TK3 =====
function calcShipping() {
    const subtotal = Number(document.getElementById("subtotal").value);
    const shipping = subtotal > 50 ? 0 : 5;
    const total = subtotal + shipping;

    document.getElementById("totalResult").textContent =
        "Total: $" + total;
}


// ===== TK8 =====
function convertHex2() {
    const hex = document.getElementById("hexInput2").value;
    document.getElementById("rgbResult2").textContent = hexToRgb(hex);
}
