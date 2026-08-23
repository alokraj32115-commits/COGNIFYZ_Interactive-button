const button = document.getElementById("colorButton");

const colors = [
    "#fef3c7",
    "#dbeafe",
    "#dcfce7",
    "#fce7f3",
    "#ede9fe",
    "#cffafe"
];

let colorIndex = 0;

button.addEventListener("click", function () {
    document.body.style.backgroundColor = colors[colorIndex];

    colorIndex++;

    if (colorIndex === colors.length) {
        colorIndex = 0;
    }
});