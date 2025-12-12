const input = document.getElementById("input");
const addBtn = document.getElementById("btn");
const list = document.getElementById("list");

function addTodo() {
    const text = input.value.trim();
    if (!text) return;

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${text}</span>

        <div class="todo__btns">
            <button class="header__btn-two">Edit</button>
            <button class="header__btn-three">Delete</button>
        </div>
    `;

    list.appendChild(li);
    input.value = "";
}

addBtn.addEventListener("click", addTodo);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});

list.addEventListener("click", (e) => {

    if (e.target.classList.contains("header__btn-three")) {
        e.target.closest("li").remove();
    }

    if (e.target.classList.contains("header__btn-two")) {
        const li = e.target.closest("li");
        const span = li.querySelector("span");

        const newText = prompt("Add new text ", span.textContent);

        if (newText && newText.trim() !== "") {
            span.textContent = newText.trim();
        }
    }
});
