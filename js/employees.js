/* =========================================================
   GLOBAL EMPIRE: CEO
   EMPLOYEES.JS
========================================================= */

/* =========================================================
   EMPLOYEE DATA
========================================================= */

const EMPLOYEES = [
  /* =========================
       DRIVERS
    ========================= */

  {
    id: "driver_beginner",
    category: "DRIVERS",
    name: "Beginner Driver",

    price: 10000,
    salary: 500,

    experience: "Beginner",
    driverClass: 1,
  },

  {
    id: "driver_professional",
    category: "DRIVERS",
    name: "Professional Driver",

    price: 50000,
    salary: 1500,

    experience: "Professional",
    driverClass: 2,
  },

  {
    id: "driver_expert",
    category: "DRIVERS",
    name: "Expert Driver",

    price: 200000,
    salary: 5000,

    experience: "Expert",
    driverClass: 3,
  },

  /* =========================
       MANAGERS
    ========================= */

  {
    id: "manager_junior",
    category: "MANAGERS",
    name: "Junior Manager",

    price: 25000,
    salary: 1000,

    experience: "Junior",

    managementCapacity: 5,
    department: "NONE",
  },

  {
    id: "manager_professional",
    category: "MANAGERS",
    name: "Professional Manager",

    price: 75000,
    salary: 3000,

    experience: "Professional",

    managementCapacity: 15,
    department: "NONE",
  },

  {
    id: "manager_expert",
    category: "MANAGERS",
    name: "Expert Manager",

    price: 150000,
    salary: 7000,

    experience: "Expert",

    managementCapacity: 30,
    department: "NONE",
  },

  /* =========================
       ACCOUNTANTS
    ========================= */

  {
    id: "accountant_junior",
    category: "ACCOUNTANTS",
    name: "Junior Accountant",

    price: 20000,
    salary: 800,

    experience: "Junior",

    accountingCapacity: 1,
  },

  {
    id: "accountant_professional",
    category: "ACCOUNTANTS",
    name: "Professional Accountant",

    price: 60000,
    salary: 2500,

    experience: "Professional",

    accountingCapacity: 3,
  },

  {
    id: "accountant_expert",
    category: "ACCOUNTANTS",
    name: "Expert Accountant",

    price: 120000,
    salary: 5500,

    experience: "Expert",

    accountingCapacity: 10,
  },
];

/* =========================================================
   CREATE EMPLOYEE LIST
========================================================= */

function createEmployees() {
  return [];
}

/* =========================================================
   HIRE EMPLOYEE
========================================================= */

function employeeTranslate(key) {
 if (typeof translate === "function") {
   return translate(key);
 }

 return key;
}

function hireEmployee(company, employeeId) {
  if (!company) {
    return false;
  }

  var employee = EMPLOYEES.find(function (item) {
    return item.id === employeeId;
  });

  if (!employee) {
    console.error("Employee not found:", employeeId);

    return false;
  }

  if (!company.employees) {
    company.employees = [];
  }

  if (Number(company.balance) < Number(employee.price)) {
    alert(employeeTranslate("notEnoughMoney"));

    return false;
  }

  company.balance = Number(company.balance) - Number(employee.price);

  var newEmployee = {
    id: employee.id,

    category: employee.category,

    name: employee.name,

    price: employee.price,

    salary: employee.salary,

    experience: employee.experience,

    status: "Available",
  };

  /* DRIVER */

  if (employee.category === "DRIVERS") {
    newEmployee.driverClass = employee.driverClass;

    newEmployee.assignedTruckId = null;
  }

  /* MANAGER */

  if (employee.category === "MANAGERS") {
    newEmployee.managementCapacity = employee.managementCapacity;

    newEmployee.department = "NONE";

    newEmployee.managedEmployees = [];
  }

  /* ACCOUNTANT */

  if (employee.category === "ACCOUNTANTS") {
    newEmployee.accountingCapacity = employee.accountingCapacity;

    newEmployee.department = "FINANCES";
  }

  company.employees.push(newEmployee);

  if (typeof saveGame === "function") {
    saveGame(company);
  }

  return true;
}

/* =========================================================
   EMPLOYEE EXPENSES
========================================================= */

function getEmployeeExpenses(company) {
  if (!company || !company.employees) {
    return 0;
  }

  return company.employees.reduce(function (total, employee) {
    return total + Number(employee.salary || 0);
  }, 0);
}

/* =========================================================
   EMPLOYEE INCOME
========================================================= */

function getEmployeeIncome(company) {
  /*
       Employees do NOT generate income.
       Business/Fleet generates income.
    */

  return 0;
}

/* =========================================================
   EMPLOYEE PROFIT
========================================================= */

function getEmployeeProfit(company) {
  return getEmployeeIncome(company) - getEmployeeExpenses(company);
}

/* =========================================================
   OPEN EMPLOYEES
========================================================= */

function openEmployees(company) {
  if (!company) {
    return;
  }

  var mainMenu = document.getElementById("mainMenu");

  var companyCreation = document.getElementById("companyCreation");

  var ceoOffice = document.getElementById("ceoOffice");

  var fleetScreen = document.getElementById("fleetScreen");

  var employeesScreen = document.getElementById("employeesScreen");

  if (mainMenu) {
    mainMenu.style.display = "none";
  }

  if (companyCreation) {
    companyCreation.style.display = "none";
  }

  if (ceoOffice) {
    ceoOffice.style.display = "none";
  }

  if (fleetScreen) {
    fleetScreen.style.display = "none";
  }

  if (!employeesScreen) {
    console.error("employeesScreen NOT FOUND");

    return;
  }

  employeesScreen.style.display = "flex";

  employeesScreen.classList.add("active");

  /* COMPANY */

  var companyElement = document.getElementById("employeesCompany");

  if (companyElement) {
    companyElement.textContent = company.companyName || "Company";
  }

  /* BALANCE */

  updateEmployeesBalance(company);

  /* RESET CATEGORY */

  var categoryButtons = document.querySelectorAll(".employee-category");

  categoryButtons.forEach(function (button) {
    button.classList.remove("active");

    if (button.dataset.category === "ALL") {
      button.classList.add("active");
    }
  });

  renderEmployees(company);

  renderEmployeeMarket("ALL");

  showEmployeeView("my-employees");
}

/* =========================================================
   BALANCE
========================================================= */

function updateEmployeesBalance(company) {
  var balance = document.getElementById("employeesBalance");

  if (!balance) {
    return;
  }

  if (typeof formatMoney === "function") {
    balance.textContent = formatMoney(Number(company.balance) || 0);
  } else {
    balance.textContent = "$" + Number(company.balance || 0).toLocaleString();
  }
}

/* =========================================================
   MY EMPLOYEES
========================================================= */

function renderEmployees(company) {
  var list = document.getElementById("employeeList");

  if (!list) {
    return;
  }

  list.innerHTML = "";

  if (!company.employees || company.employees.length === 0) {
    var empty = document.createElement("div");

    empty.className = "empty-employees";

    empty.textContent = employeeTranslate("noEmployees");

    list.appendChild(empty);

    return;
  }

  company.employees.forEach(function (employee) {
    var card = document.createElement("div");

    card.className = "employee-card";

    var category = document.createElement("div");

    category.className = "employee-category-name";

    category.textContent = employee.category;

    var name = document.createElement("div");

    name.className = "employee-name";

    name.textContent = employee.name;

    var info = document.createElement("div");

    info.className = "employee-info";

    addEmployeeInfo(info, employeeTranslate("salary"), money(employee.salary));

    addEmployeeInfo(info, employeeTranslate("experience"), employee.experience);

    addEmployeeInfo(
      info,
      employeeTranslate("status"),
      employeeTranslate(
        String(employee.status || "available").toLowerCase()
      )
    );

    /*
               DRIVER CLASS
            */

    if (employee.category === "DRIVERS") {
      addEmployeeInfo(info, employeeTranslate("driverClass"), employee.driverClass);
    }

    /*
               MANAGER CAPACITY
            */

    if (employee.category === "MANAGERS") {
      addEmployeeInfo(info, employeeTranslate("managementCapacity"), employee.managementCapacity);

      addEmployeeInfo(
        info,
        employeeTranslate("department"),
        employeeTranslate(
          String(employee.department || "NONE").toLowerCase()
        )
      );
    }

    /*
               ACCOUNTANT CAPACITY
            */

    if (employee.category === "ACCOUNTANTS") {
      addEmployeeInfo(info, employeeTranslate("accountingCapacity"), employee.accountingCapacity);
    }

    card.appendChild(category);

    card.appendChild(name);

    card.appendChild(info);

    card.addEventListener("click", function () {
      showEmployeeDetails(employee);
    });

    list.appendChild(card);
  });
}

/* =========================================================
   EMPLOYEE MARKET
========================================================= */

function renderEmployeeMarket(category) {
  var market = document.getElementById("employeeMarket");

  if (!market) {
    console.error("employeeMarket not found.");

    return;
  }

  market.innerHTML = "";

  var employees;

  if (category === "ALL") {
    employees = EMPLOYEES;
  } else {
    employees = EMPLOYEES.filter(function (employee) {
      return employee.category === category;
    });
  }

  employees.forEach(function (employee) {
    createEmployeeMarketCard(market, employee);
  });
}

/* =========================================================
   MARKET CARD
========================================================= */

function createEmployeeMarketCard(parent, employee) {
  var card = document.createElement("div");

  card.className = "employee-market-card";

  var category = document.createElement("div");

  category.className = "employee-category-name";

  category.textContent = employeeTranslate(employee.category.toLowerCase());

  var name = document.createElement("div");

  name.className = "employee-name";

  name.textContent = employee.name;

  var price = document.createElement("div");

  price.className = "employee-price";

  price.textContent = money(employee.price);

  card.appendChild(category);

  card.appendChild(name);

  card.appendChild(price);

  /*
       DRIVER INFORMATION
    */

  if (employee.category === "DRIVERS") {
    addEmployeeInfo(card, employeeTranslate("classLabel"), employee.driverClass);
  }

  /*
       MANAGER INFORMATION
    */

  if (employee.category === "MANAGERS") {
    addEmployeeInfo(
      card,
      employeeTranslate("management"),
      employee.managementCapacity + " workers",
    );
  }

  /*
       ACCOUNTANT INFORMATION
    */

  if (employee.category === "ACCOUNTANTS") {
    addEmployeeInfo(card, employeeTranslate("reports"), employee.accountingCapacity);
  }

  var hireButton =
    document.createElement("button");

  hireButton.type = "button";
  hireButton.className = "hire-employee";
  hireButton.textContent =
    employeeTranslate("hireEmployee");

  hireButton.addEventListener("click", function (event) {
    event.stopPropagation();
    hireEmployeeFromMarket(employee);
  });

  card.appendChild(hireButton);

  card.addEventListener("click", function () {
    showEmployeeDetails(employee);
  });

  parent.appendChild(card);
}

function hireEmployeeFromMarket(employee) {
  var company =
    typeof loadGame === "function"
      ? loadGame()
      : null;

  if (!company) {
    alert(employeeTranslate("noSavedGame"));
    return false;
  }

  var result =
    hireEmployee(company, employee.id);

  if (!result) {
    return false;
  }

  updateEmployeesBalance(company);

  if (typeof updateOffice === "function") {
    updateOffice(company);
  }

  renderEmployees(company);

  var activeCategory =
    document.querySelector(
      ".employee-category[data-category].active"
    );

  renderEmployeeMarket(
    activeCategory
      ? activeCategory.dataset.category
      : "ALL"
  );

  if (typeof showToast === "function") {
    showToast(
      employeeTranslate("employeePurchased"),
      "success"
    );
  }

  return true;
}

/* =========================================================
   EMPLOYEE DETAILS
========================================================= */

function showEmployeeDetails(employee) {
  window.selectedEmployeeForDetails = employee;
  var details = document.getElementById("employeeDetails");

  if (!details) {
    return;
  }

  details.innerHTML = "";

  var category = document.createElement("div");
  category.className = "detail-category";
  category.textContent = employeeTranslate(employee.category.toLowerCase());

  var name = document.createElement("div");
  name.className = "detail-name";
  name.textContent = employee.name;

  var stats = document.createElement("div");
  stats.className = "employee-detail-stats";

  createEmployeeDetailStat(
    stats,
    employeeTranslate("hiringCost"),
    money(employee.price)
  );

  createEmployeeDetailStat(
    stats,
    employeeTranslate("salary"),
    money(employee.salary)
  );

  createEmployeeDetailStat(
    stats,
    employeeTranslate("experience"),
    employee.experience
  );

  /* DRIVER */

  if (employee.category === "DRIVERS") {
    createEmployeeDetailStat(
      stats,
      employeeTranslate("driverClass"),
      employee.driverClass
    );
  }

  /* MANAGER */

  if (employee.category === "MANAGERS") {
    createEmployeeDetailStat(
      stats,
      employeeTranslate("managementCapacity"),
      employee.managementCapacity + " workers"
    );

    createEmployeeDetailStat(
      stats,
      employeeTranslate("department"),
      employeeTranslate(
        String(employee.department || "NONE").toLowerCase()
      )
    );

    createEmployeeDetailStat(
      stats,
      employeeTranslate("workers"),
      getManagerWorkerCount(employee) +
        " / " +
        (employee.managementCapacity || 0)
    );
  }

  /* ACCOUNTANT */

  if (employee.category === "ACCOUNTANTS") {
    createEmployeeDetailStat(
      stats,
      employeeTranslate("accountingCapacity"),
      employee.accountingCapacity + " departments"
    );
  }

  details.appendChild(category);
  details.appendChild(name);
  details.appendChild(stats);


  /* MANAGER BUTTON */

  if (employee.category === "MANAGERS") {
    var assignButton =
      document.createElement("button");

    assignButton.className = "hire-employee";

    assignButton.textContent =
      employee.department === "TRUCKING"
        ? employeeTranslate("managingTrucking")
        : employeeTranslate("assignToTrucking");

    assignButton.addEventListener(
      "click",
      function () {

        var company = loadGame();

        if (!company) {
          return;
        }

        var success =
          assignManagerToTrucking(
            company,
            employee.id
          );

        if (!success) {
          return;
        }

        updateEmployeesBalance(company);

        renderEmployees(company);

        var updatedManager =
          company.employees.find(
            function (item) {
              return item.id === employee.id;
            }
          );

        showEmployeeDetails(
          updatedManager
        );

      }
    );

    details.appendChild(assignButton);
  }


  /* HIRE BUTTON */

  var hireButton =
    document.createElement("button");

  hireButton.className = "hire-employee";
  hireButton.textContent = employeeTranslate("hireEmployee");

  hireButton.addEventListener(
    "click",
    function () {

      var company = loadGame();

      if (!company) {
        alert(employeeTranslate("noSavedGame"));
        return;
      }

      var result =
        hireEmployee(
          company,
          employee.id
        );

      if (!result) {
        return;
      }

      updateEmployeesBalance(company);

      if (
        typeof updateOffice ===
        "function"
      ) {
        updateOffice(company);
      }

      renderEmployees(company);

      details.innerHTML = "";

      var success =
        document.createElement("div");

      success.className =
        "empty-employee-details";

      success.textContent =
        "Employee hired successfully.";

      details.appendChild(success);
    }
  );

  details.appendChild(hireButton);
}
/* =========================================================
   DETAIL STAT
========================================================= */

function createEmployeeDetailStat(parent, label, value) {
  var stat = document.createElement("div");

  stat.className = "employee-detail-stat";

  var labelElement = document.createElement("span");

  labelElement.textContent = label;

  var valueElement = document.createElement("strong");

  valueElement.textContent = value;

  stat.appendChild(labelElement);

  stat.appendChild(valueElement);

  parent.appendChild(stat);
}

/* =========================================================
   EMPLOYEE INFO
========================================================= */

function addEmployeeInfo(parent, label, value) {
  var box = document.createElement("div");

  var labelElement = document.createElement("span");

  labelElement.textContent = label;

  var valueElement = document.createElement("strong");

  valueElement.textContent = value;

  box.appendChild(labelElement);

  box.appendChild(valueElement);

  parent.appendChild(box);
}

/* =========================================================
   MONEY
========================================================= */

function money(value) {
  if (typeof formatMoney === "function") {
    return formatMoney(Number(value) || 0);
  }

  return "$" + Number(value || 0).toLocaleString();
}

/* =========================================================
   CATEGORY FILTER
========================================================= */

function setupEmployeeCategories() {
  var buttons = document.querySelectorAll(
    ".employee-category[data-category]"
  );

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      buttons.forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");

      showEmployeeView("hiring-market");
      renderEmployeeMarket(button.dataset.category);
    });
  });
}

function showEmployeeView(view) {
  var myEmployeesSection =
    document.getElementById("myEmployeesSection");
  var hiringMarketSection =
    document.getElementById("hiringMarketSection");
  var buttons =
    document.querySelectorAll(".employee-view-button");

  if (!myEmployeesSection || !hiringMarketSection) {
    return;
  }

  var showMyEmployees = view === "my-employees";
  myEmployeesSection.hidden = !showMyEmployees;
  hiringMarketSection.hidden = showMyEmployees;

  buttons.forEach(function (button) {
    button.classList.toggle(
      "active",
      button.dataset.employeeView === view
    );
  });
}

function setupEmployeeViewButtons() {
  var buttons =
    document.querySelectorAll(".employee-view-button");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      showEmployeeView(button.dataset.employeeView);
    });
  });
}

/* =========================================================
   EMPLOYEES BUTTON
========================================================= */

function setupEmployeesButton() {
  var button = document.querySelector('[data-action="employees"]');

  if (!button) {
    console.error("EMPLOYEES BUTTON NOT FOUND");

    return;
  }

  button.addEventListener("click", function (event) {
    event.preventDefault();

    event.stopPropagation();

    var company = typeof loadGame === "function" ? loadGame() : null;

    if (!company) {
      alert(employeeTranslate("noSavedGame"));

      return;
    }

    openEmployees(company);
  });
}

/* =========================================================
   BACK BUTTON
========================================================= */

function setupEmployeesBackButton() {
  var button = document.getElementById("backEmployees");

  if (!button) {
    return;
  }

  function refreshEmployeesLanguage() {
    var company =
      typeof loadGame === "function" ? loadGame() : null;

    if (company) {
      renderEmployees(company);
    }

    var activeCategory =
      document.querySelector(
        ".employee-category[data-category].active"
      );

    renderEmployeeMarket(
      activeCategory
        ? activeCategory.dataset.category
        : "ALL"
    );

    var selectedEmployee =
      window.selectedEmployeeForDetails;

    if (selectedEmployee) {
      showEmployeeDetails(selectedEmployee);
    } else {
      var details =
        document.getElementById("employeeDetails");

      if (details) {
        details.innerHTML = "";
        var empty =
          document.createElement("div");
        empty.className = "empty-employee-details";
        empty.textContent =
          employeeTranslate("selectEmployee");
        details.appendChild(empty);
      }
    }
  }

  button.addEventListener("click", function () {
    var employeesScreen = document.getElementById("employeesScreen");

    var office = document.getElementById("ceoOffice");

    if (employeesScreen) {
      employeesScreen.classList.remove("active");

      employeesScreen.style.display = "none";
    }

    if (office) {
      office.classList.add("active");

      office.style.display = "flex";
    }

    var company = typeof loadGame === "function" ? loadGame() : null;

    if (company && typeof updateOffice === "function") {
      updateOffice(company);
    }
  });
}

/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  setupEmployeesButton();

  setupEmployeesBackButton();

  setupEmployeeCategories();

  setupEmployeeViewButtons();
});
/* =========================================================
   MANAGER DEPARTMENT
========================================================= */

function assignManagerToTrucking(company, managerId) {
  if (!company) {
    return false;
  }

  if (!company.employees) {
    return false;
  }

  var manager = company.employees.find(function (employee) {
    return employee.id === managerId && employee.category === "MANAGERS";
  });

  if (!manager) {
    return false;
  }

  manager.department = "TRUCKING";
  manager.status = "Managing";

  if (!manager.managedEmployees) {
    manager.managedEmployees = [];
  }

  saveGame(company);

  return true;
}

/* =========================================================
   MANAGER WORKER CAPACITY
========================================================= */

function getManagerWorkerCount(manager) {
  if (!manager || !manager.managedEmployees) {
    return 0;
  }

  return manager.managedEmployees.length;
}
/* =========================================================
   MANAGER AUTO WORK
========================================================= */

function managerAutoWork(company) {

    if (!company) {
        return;
    }

    if (!company.employees) {
        return;
    }

    if (!company.fleet) {
        company.fleet = [];
    }


    var managers = company.employees.filter(function(employee) {

        return (
            employee.category === "MANAGERS" &&
            employee.department === "TRUCKING"
        );

    });


    if (managers.length === 0) {
        return;
    }


    var drivers = company.employees.filter(function(employee) {

        return (
            employee.category === "DRIVERS"
        );

    });


    if (drivers.length === 0) {
        return;
    }


    /* =====================================================
       RESET MANAGER WORKERS
    ===================================================== */

    managers.forEach(function(manager) {

        if (!manager.managedEmployees) {
            manager.managedEmployees = [];
        }

    });


    /* =====================================================
       ASSIGN DRIVERS TO MANAGERS
    ===================================================== */

    drivers.forEach(function(driver) {

        var alreadyManaged =
            managers.some(function(manager) {

                return (
                    manager.managedEmployees &&
                    manager.managedEmployees.indexOf(
                        driver.id
                    ) !== -1
                );

            });


        if (alreadyManaged) {
            return;
        }


        var manager =
            managers.find(function(item) {

                return (
                    item.managedEmployees.length <
                    Number(item.managementCapacity || 0)
                );

            });


        if (!manager) {
            return;
        }


        manager.managedEmployees.push(
            driver.id
        );


        driver.status =
            "Working";

    });


    /* =====================================================
       ASSIGN DRIVERS TO TRUCKS
    ===================================================== */

    company.fleet.forEach(function(truck, truckIndex) {

        if (truck.driverId) {
            return;
        }


        var suitableDriver =
            drivers.find(function(driver) {

                if (!driver.assignedTruckId &&
                    driver.status === "Working") {

                    return canDriverWorkTruck(
                        driver,
                        truck
                    );

                }

                return false;

            });


        if (!suitableDriver) {
            return;
        }


        truck.driverId =
            suitableDriver.id;


        suitableDriver.assignedTruckId =
            truckIndex;


        suitableDriver.status =
            "Working";

    });


    /* =====================================================
       MANAGER CONTRACT DISPATCH
    ===================================================== */

    if (
        typeof dispatchContractByManager ===
        "function"
    ) {

        dispatchContractByManager(
            company
        );

    }


    /* =====================================================
       SAVE
    ===================================================== */

    if (typeof saveGame === "function") {
        saveGame(company);
    }

}


/* =========================================================
   DRIVER / TRUCK COMPATIBILITY
========================================================= */

function canDriverWorkTruck(driver, truck) {

    if (!driver || !truck) {
        return false;
    }


    var driverClass =
        Number(driver.driverClass || 1);


    var truckClass =
        Number(
            truck.requiredDriverClass ||
            truck.driverClass ||
            truck.class ||
            1
        );


    return driverClass >= truckClass;

}