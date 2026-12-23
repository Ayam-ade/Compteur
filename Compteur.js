const number = document.querySelector("#number");
const plus = document.querySelector("#plus");
const minus = document.querySelector("#minus");
console.log(number, plus, minus);

minus.addEventListener("click", () => {
    if (Number(number.textContent) > 0) {
        number.textContent = Number(number.textContent) -1;
    }
}
)
plus.addEventListener("click", () => {
    number.textContent = Number(number.textContent) +1;
}
);