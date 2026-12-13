function calculateProfit(company) {
    return company.income - company.expenses;
}

function addIncome(company, amount) {
    company.income += amount;
    company.balance += amount;
}

function addExpense(company, amount) {
    company.expenses += amount;
    company.balance -= amount;
}

function getProfit(company) {
    return calculateProfit(company);
}


function processCompanyEconomy(company) {

    if (!company.fleet) {
        company.fleet = [];
    }

    const fleetIncome = getFleetIncome(company);
    const fleetExpenses = getFleetExpenses(company);

    company.income = fleetIncome;
    company.expenses = fleetExpenses;

    const profit = fleetIncome - fleetExpenses;

    company.balance += profit;

    saveGame(company);

    if (document.getElementById("ceoOffice").classList.contains("active")) {
        updateOffice(company);
    }

    if (document.getElementById("fleetScreen").classList.contains("active")) {
        document.getElementById("fleetBalance").textContent =
            formatMoney(company.balance);
    }
}


setInterval(() => {

    const company = loadGame();

    if (!company) {
        return;
    }

    processCompanyEconomy(company);

}, 15000);