const form = document.getElementById("expense-form");

const expenseList = document.getElementById("expense-list");

form.addEventListener("submit", addExpense);

function addExpense(e) {

    e.preventDefault();

    const amount =
        document.getElementById("amount").value;

    const description =
        document.getElementById("description").value;

    const category =
        document.getElementById("category").value;

    const expense = {
        amount,
        description,
        category
    };

    // local storage
    localStorage.setItem(
        description,
        JSON.stringify(expense)
    );

    // create li
    const li = document.createElement("li");

    li.className =
        "list-group-item d-flex justify-content-between";

    li.innerHTML = `
        ${amount} - ${description} - ${category}

        <div>

            <button class="btn btn-danger btn-sm delete">
                Delete
            </button>

            <button class="btn btn-warning btn-sm edit">
                Edit
            </button>

        </div>
    `;

    expenseList.appendChild(li);

    // delete
    li.querySelector(".delete")
        .addEventListener("click", function () {

        localStorage.removeItem(description);

        expenseList.removeChild(li);

    });

    // edit
    li.querySelector(".edit")
        .addEventListener("click", function () {

        localStorage.removeItem(description);

        document.getElementById("amount").value =
            amount;

        document.getElementById("description").value =
            description;

        document.getElementById("category").value =
            category;

        expenseList.removeChild(li);

    });

    form.reset();
}