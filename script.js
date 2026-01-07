document.addEventListener('DOMContentLoaded', () => {
    const expenseName = document.getElementById('expense-name');
    const expenseAmount = document.getElementById('expense-amount');
    const expenseCategory = document.getElementById('expense-category');
    const customCategory = document.getElementById('custom-category');
    const expenseDate = document.getElementById('expense-date');
    const addExpenseBtn = document.getElementById('add-expense');
    const expensesList = document.getElementById('expenses');
    const totalAmount = document.getElementById('total-amount');

    let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

    expenseCategory.addEventListener('change', () => {
        if (expenseCategory.value === 'Other') {
            customCategory.style.display = 'block';
            customCategory.required = true;
        } else {
            customCategory.style.display = 'none';
            customCategory.required = false;
            customCategory.value = '';
        }
    });

    function renderExpenses() {
        expenses.sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by date descending
        expensesList.innerHTML = '';
        let total = 0;
        expenses.forEach((expense, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${expense.name} - ${expense.category} - ₹${expense.amount.toFixed(2)} - ${new Date(expense.date).toLocaleDateString()}</span>
                <button class="delete-btn" data-index="${index}">Delete</button>
            `;
            expensesList.appendChild(li);
            total += expense.amount;
        });
        totalAmount.textContent = total.toFixed(2);
    }

    function addExpense() {
        const name = expenseName.value.trim();
        const amount = parseFloat(expenseAmount.value);
        let category = expenseCategory.value;
        const date = expenseDate.value;

        if (category === 'Other') {
            category = customCategory.value.trim();
            if (!category) {
                alert('Please specify the other category.');
                return;
            }
        }

        if (name && amount > 0 && category && date) {
            expenses.push({ name, amount, category, date });
            localStorage.setItem('expenses', JSON.stringify(expenses));
            renderExpenses();
            expenseName.value = '';
            expenseAmount.value = '';
            customCategory.value = '';
            expenseDate.value = '';
            expenseCategory.value = 'Food'; // reset to default
            customCategory.style.display = 'none';
            customCategory.required = false;
        } else {
            alert('Please enter all required fields.');
        }
    }

    function deleteExpense(index) {
        expenses.splice(index, 1);
        localStorage.setItem('expenses', JSON.stringify(expenses));
        renderExpenses();
    }

    addExpenseBtn.addEventListener('click', addExpense);

    expensesList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const index = e.target.getAttribute('data-index');
            deleteExpense(index);
        }
    });

    renderExpenses();
});