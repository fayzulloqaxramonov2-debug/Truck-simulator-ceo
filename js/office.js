function openOffice(company) {
    document
        .getElementById("companyCreation")
        .classList.remove("active");

    document
        .getElementById("ceoOffice")
        .classList.add("active");

    updateOffice(company);
}


function updateOffice(company) {
    document.getElementById("officeCompany")
        .textContent = company.companyName;

    document.getElementById("officeCEO")
        .textContent = `CEO: ${company.ceoName}`;

    document.getElementById("officeBalance")
        .textContent = formatMoney(company.balance);

    document.getElementById("officeIncome")
        .textContent = formatMoney(company.income);

    document.getElementById("officeExpenses")
        .textContent = formatMoney(company.expenses);

    document.getElementById("officeProfit")
        .textContent = formatMoney(
            getProfit(company)
        );

    document.getElementById("officeLevel")
        .textContent = company.level;

    document.getElementById("officeReputation")
        .textContent = company.reputation;

    document.getElementById("officeCountry")
        .textContent = company.country;

    document.getElementById("officeDifficulty")
        .textContent = company.difficulty;
}


function formatMoney(value) {
    return new Intl.NumberFormat(
        "en-US",
        {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0
        }
    ).format(value);
}
const fleetButton = document.querySelector(
    '[data-action="fleet"]'
);

fleetButton.addEventListener("click", () => {

    const company = loadGame();

    if (!company) {
        return;
    }

    openFleet(company);

});