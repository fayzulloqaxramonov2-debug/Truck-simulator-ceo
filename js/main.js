const newGameBtn = document.getElementById("newGameBtn");
const continueBtn = document.getElementById("continueBtn");
const settingsBtn = document.getElementById("settingsBtn");
const creditsBtn = document.getElementById("creditsBtn");
const exitBtn = document.getElementById("exitBtn");

const companyCreation = document.getElementById("companyCreation");
const backButton = document.getElementById("backButton");

const ceoNameInput = document.getElementById("ceoName");
const companyNameInput = document.getElementById("companyName");
const countryInput = document.getElementById("country");

const difficultyButtons = document.querySelectorAll(".difficulty");
const startCompanyButton = document.getElementById("startCompany");

const ceoOffice = document.getElementById("ceoOffice");

let selectedDifficulty = "easy";


/* =========================================================
   NEW GAME
========================================================= */

if (newGameBtn) {

    newGameBtn.addEventListener("click", function () {

        const mainMenu =
            document.getElementById("mainMenu");

        if (mainMenu) {
            mainMenu.classList.remove("active");
            mainMenu.style.display = "none";
        }

        if (companyCreation) {
            companyCreation.classList.add("active");
            companyCreation.style.display = "flex";
        }

    });

}


/* =========================================================
   BACK TO MAIN MENU
========================================================= */

if (backButton) {

    backButton.addEventListener("click", function () {

        if (companyCreation) {
            companyCreation.classList.remove("active");
            companyCreation.style.display = "none";
        }

        const mainMenu =
            document.getElementById("mainMenu");

        if (mainMenu) {
            mainMenu.classList.add("active");
            mainMenu.style.display = "flex";
        }

    });

}


/* =========================================================
   DIFFICULTY
========================================================= */

difficultyButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        difficultyButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedDifficulty =
            button.dataset.difficulty;

    });

});


/* =========================================================
   START COMPANY
========================================================= */

if (startCompanyButton) {

    startCompanyButton.addEventListener("click", function () {

        const ceoName =
            ceoNameInput.value.trim();

        const companyName =
            companyNameInput.value.trim();

        const country =
            countryInput.value;


        if (!ceoName) {

            alert(
                "Please enter the CEO name."
            );

            ceoNameInput.focus();

            return;
        }


        if (!companyName) {

            alert(
                "Please enter the company name."
            );

            companyNameInput.focus();

            return;
        }


        const company = {

            ceoName: ceoName,

            companyName: companyName,

            country: country,

            difficulty: selectedDifficulty,

            balance: getStartingBalance(),

            income: 0,

            expenses: 0,

            level: 1,

            reputation: 0,

            fleet: [],

            employees: []

        };


        saveGame(company);

        openOffice(company);

    });

}


/* =========================================================
   STARTING BALANCE
========================================================= */

function getStartingBalance() {

    if (selectedDifficulty === "easy") {
        return 5000000;
    }

    if (selectedDifficulty === "normal") {
        return 2500000;
    }

    if (selectedDifficulty === "hard") {
        return 1000000;
    }

    return 2500000;

}


/* =========================================================
   OPEN OFFICE
========================================================= */

function openOffice(company) {

    if (!company) {
        return;
    }


    const mainMenu =
        document.getElementById("mainMenu");

    const companyCreation =
        document.getElementById("companyCreation");

    const fleetScreen =
        document.getElementById("fleetScreen");

    const employeesScreen =
        document.getElementById("employeesScreen");


    if (mainMenu) {

        mainMenu.classList.remove("active");
        mainMenu.style.display = "none";

    }


    if (companyCreation) {

        companyCreation.classList.remove("active");
        companyCreation.style.display = "none";

    }


    if (fleetScreen) {

        fleetScreen.classList.remove("active");
        fleetScreen.style.display = "none";

    }


    if (employeesScreen) {

        employeesScreen.classList.remove("active");
        employeesScreen.style.display = "none";

    }


    if (ceoOffice) {

        ceoOffice.classList.add("active");
        ceoOffice.style.display = "flex";

    }


    updateOffice(company);

}


/* =========================================================
   UPDATE OFFICE
========================================================= */

function updateOffice(company) {

    if (!company) {
        return;
    }


    if (!company.fleet) {
        company.fleet = [];
    }


    if (!company.employees) {
        company.employees = [];
    }


    const officeCompany =
        document.getElementById("officeCompany");

    const officeCEO =
        document.getElementById("officeCEO");

    const officeBalance =
        document.getElementById("officeBalance");

    const officeIncome =
        document.getElementById("officeIncome");

    const officeExpenses =
        document.getElementById("officeExpenses");

    const officeProfit =
        document.getElementById("officeProfit");

    const officeLevel =
        document.getElementById("officeLevel");

    const officeReputation =
        document.getElementById("officeReputation");

    const officeCountry =
        document.getElementById("officeCountry");

    const officeDifficulty =
        document.getElementById("officeDifficulty");


    /* =====================================================
       FLEET INCOME
    ===================================================== */

    let fleetIncome = 0;


    company.fleet.forEach(function (truck) {

        /*
           Truck works only when
           a driver is assigned.
        */

        if (!truck.driverId) {
            return;
        }

        fleetIncome +=
            Number(truck.income) || 0;

    });


    /* =====================================================
       FLEET EXPENSES
    ===================================================== */

    let fleetExpenses = 0;


    company.fleet.forEach(function (truck) {

        /*
           Idle truck does not generate
           active business expenses.
        */

        if (!truck.driverId) {
            return;
        }

        fleetExpenses +=
            Number(truck.expenses) || 0;

    });


    /* =====================================================
       EMPLOYEE INCOME
    ===================================================== */

    let employeeIncome = 0;


    if (
        typeof getEmployeeIncome ===
        "function"
    ) {

        employeeIncome =
            getEmployeeIncome(company);

    }


    /* =====================================================
       EMPLOYEE EXPENSES
    ===================================================== */

    let employeeExpenses = 0;


    /*
       We keep employee salary expenses
       available to the system, but your
       current employee system may return 0
       depending on its current logic.
    */

    if (
        typeof getEmployeeExpenses ===
        "function"
    ) {

        employeeExpenses =
            getEmployeeExpenses(company);

    }


    /* =====================================================
       TOTAL
    ===================================================== */

    const totalIncome =
        fleetIncome +
        employeeIncome;


    const totalExpenses =
        fleetExpenses +
        employeeExpenses;


    const profit =
        totalIncome -
        totalExpenses;


    company.income =
        totalIncome;


    company.expenses =
        totalExpenses;


    /* =====================================================
       COMPANY
    ===================================================== */

    if (officeCompany) {

        officeCompany.textContent =
            company.companyName ||
            "Company";

    }


    /* =====================================================
       CEO
    ===================================================== */

    if (officeCEO) {

        officeCEO.textContent =
            company.ceoName ||
            "CEO";

    }


    /* =====================================================
       BALANCE
    ===================================================== */

    if (officeBalance) {

        officeBalance.textContent =
            formatMoney(
                Number(company.balance) || 0
            );

    }


    /* =====================================================
       INCOME
    ===================================================== */

    if (officeIncome) {

        officeIncome.textContent =
            formatMoney(
                totalIncome
            );

    }


    /* =====================================================
       EXPENSES
    ===================================================== */

    if (officeExpenses) {

        officeExpenses.textContent =
            formatMoney(
                totalExpenses
            );

    }


    /* =====================================================
       PROFIT
    ===================================================== */

    if (officeProfit) {

        officeProfit.textContent =
            formatMoney(
                profit
            );

    }


    /* =====================================================
       LEVEL
    ===================================================== */

    if (officeLevel) {

        officeLevel.textContent =
            company.level || 1;

    }


    /* =====================================================
       REPUTATION
    ===================================================== */

    if (officeReputation) {

        officeReputation.textContent =
            company.reputation || 0;

    }


    /* =====================================================
       COUNTRY
    ===================================================== */

    if (officeCountry) {

        officeCountry.textContent =
            company.country || "-";

    }


    /* =====================================================
       DIFFICULTY
    ===================================================== */

    if (officeDifficulty) {

        officeDifficulty.textContent =
            company.difficulty || "-";

    }

}


/* =========================================================
   CONTINUE
========================================================= */

if (continueBtn) {

    continueBtn.addEventListener("click", function () {

        const company =
            loadGame();


        if (!company) {

            alert(
                "No saved game found."
            );

            return;
        }


        if (!company.fleet) {
            company.fleet = [];
        }


        if (!company.employees) {
            company.employees = [];
        }


        /*
           Old saves compatibility.
        */

        company.fleet.forEach(function (truck) {

            if (!("driverId" in truck)) {
                truck.driverId = null;
            }

        });


        openOffice(company);

    });

}


/* =========================================================
   SETTINGS
========================================================= */

if (settingsBtn) {

    settingsBtn.addEventListener("click", function () {

        console.log("Settings");

    });

}


/* =========================================================
   CREDITS
========================================================= */

if (creditsBtn) {

    creditsBtn.addEventListener("click", function () {

        console.log("Credits");

    });

}


/* =========================================================
   EXIT
========================================================= */

if (exitBtn) {

    exitBtn.addEventListener("click", function () {

        console.log("Exit");

    });

}


/* =========================================================
   COMPANY INCOME SYSTEM
========================================================= */

setInterval(function () {

    const company =
        loadGame();


    if (!company) {
        return;
    }


    if (!company.fleet) {
        company.fleet = [];
    }


    if (!company.employees) {
        company.employees = [];
    }


    /* =====================================================
       OLD SAVE COMPATIBILITY
    ===================================================== */

    company.fleet.forEach(function (truck) {

        if (!("driverId" in truck)) {
            truck.driverId = null;
        }

    });


    /* =====================================================
       MANAGER AUTO WORK
    ===================================================== */

    if (
        typeof managerAutoWork ===
        "function"
    ) {

        managerAutoWork(company);

    }


    /* =====================================================
       FLEET
    ===================================================== */

    let fleetIncome = 0;

    let fleetExpenses = 0;


    company.fleet.forEach(function (truck) {

        /*
           NO DRIVER = NO WORK
        */

        if (!truck.driverId) {
            return;
        }


        fleetIncome +=
            Number(truck.income) || 0;


        fleetExpenses +=
            Number(truck.expenses) || 0;

    });


    /* =====================================================
       EMPLOYEES
    ===================================================== */

    let employeeIncome = 0;

    let employeeExpenses = 0;


    if (
        typeof getEmployeeIncome ===
        "function"
    ) {

        employeeIncome =
            getEmployeeIncome(company);

    }


    if (
        typeof getEmployeeExpenses ===
        "function"
    ) {

        employeeExpenses =
            getEmployeeExpenses(company);

    }


    /* =====================================================
       TOTAL
    ===================================================== */

    const income =
        fleetIncome +
        employeeIncome;


    const expenses =
        fleetExpenses +
        employeeExpenses;


    const profit =
        income -
        expenses;


    /* =====================================================
       MONEY
    ===================================================== */

    company.balance =
        Number(company.balance || 0) +
        profit;


    company.income =
        income;


    company.expenses =
        expenses;


    /* =====================================================
       SAVE
    ===================================================== */

    saveGame(company);


    /* =====================================================
       OFFICE
    ===================================================== */

    updateOffice(company);


    /* =====================================================
       FLEET BALANCE
    ===================================================== */

    const fleetBalance =
        document.getElementById(
            "fleetBalance"
        );


    if (fleetBalance) {

        fleetBalance.textContent =
            formatMoney(
                company.balance
            );

    }


    /* =====================================================
       EMPLOYEES BALANCE
    ===================================================== */

    const employeesBalance =
        document.getElementById(
            "employeesBalance"
        );


    if (employeesBalance) {

        employeesBalance.textContent =
            formatMoney(
                company.balance
            );

    }


}, 15000);