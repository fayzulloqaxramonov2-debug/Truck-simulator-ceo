/* =========================================================
   GLOBAL EMPIRE: CEO
   FLEET.JS
========================================================= */


/* =========================================================
   CREATE FLEET
========================================================= */

function createFleet() {
    return [];
}


/* =========================================================
   BUY TRUCK
========================================================= */

var selectedFleetTruck = null;

function fleetTranslate(key) {
    if (typeof translate === "function") {
        return translate(key);
    }

    return key;
}

function buyTruck(company, truckId) {

    if (!company) {
        return false;
    }

    var truck = TRUCKS.find(function (item) {
        return item.id === truckId;
    });

    if (!truck) {
        console.error("Truck not found:", truckId);
        return false;
    }


    var balance =
        Number(company.balance) || 0;

    var price =
        Number(truck.price) || 0;


    if (balance < price) {
        alert(fleetTranslate("notEnoughMoney"));
        return false;
    }

    if (!company.fleet) {
        company.fleet = [];
    }


    company.balance =
        balance - price;


    company.fleet.push({

        id: truck.id,

        brand: truck.brand,

        name: truck.name,

        price: Number(truck.price),

        income: Number(truck.income),

        expenses: Number(truck.expenses),

        condition: Number(truck.condition),

        status: "Available",

        /* No driver = truck does not work */
        driverId: null

    });


    if (typeof saveGame === "function") {
        saveGame(company);
    }


    return true;
}


/* =========================================================
   FLEET STATS
========================================================= */

function getFleetIncome(company) {

    if (!company || !company.fleet) {
        return 0;
    }


    return company.fleet.reduce(
        function (total, truck) {

            /*
               Truck earns only when
               a driver is assigned.
            */

            if (!truck.driverId) {
                return total;
            }


            return (
                total +
                Number(truck.income || 0)
            );

        },
        0
    );
}


function getFleetExpenses(company) {

    if (!company || !company.fleet) {
        return 0;
    }


    return company.fleet.reduce(
        function (total, truck) {

            /*
               Idle truck has no active
               business expenses.
            */

            if (!truck.driverId) {
                return total;
            }


            return (
                total +
                Number(truck.expenses || 0)
            );

        },
        0
    );
}


function getFleetProfit(company) {

    return (
        getFleetIncome(company) -
        getFleetExpenses(company)
    );
}


/* =========================================================
   OPEN FLEET
========================================================= */

function openFleet(company) {

    if (!company) {
        return;
    }


    if (!company.fleet) {
        company.fleet = [];
    }


    /*
       Compatibility for old saves.
    */

    company.fleet.forEach(function (truck) {

        if (!("driverId" in truck)) {
            truck.driverId = null;
        }

        if (!truck.status) {
            truck.status = "Available";
        }

    });


    var mainMenu =
        document.getElementById("mainMenu");

    var companyCreation =
        document.getElementById("companyCreation");

    var ceoOffice =
        document.getElementById("ceoOffice");

    var fleetScreen =
        document.getElementById("fleetScreen");


    /* HIDE MENU */

    if (mainMenu) {
        mainMenu.style.display = "none";
        mainMenu.classList.remove("active");
    }


    /* HIDE CREATION */

    if (companyCreation) {
        companyCreation.style.display = "none";
        companyCreation.classList.remove("active");
    }


    /* HIDE OFFICE */

    if (ceoOffice) {
        ceoOffice.style.display = "none";
        ceoOffice.classList.remove("active");
    }


    /* SHOW FLEET */

    if (!fleetScreen) {
        console.error("fleetScreen NOT FOUND");
        return;
    }


    fleetScreen.style.display = "flex";
    fleetScreen.style.visibility = "visible";
    fleetScreen.style.opacity = "1";

    fleetScreen.classList.add("active");


    /* COMPANY */

    var fleetCompany =
        document.getElementById("fleetCompany");

    if (fleetCompany) {
        fleetCompany.textContent =
            company.companyName || "Company";
    }


    /* BALANCE */

    var fleetBalance =
        document.getElementById("fleetBalance");

    if (fleetBalance) {
        fleetBalance.textContent =
            money(company.balance);
    }


    /* RENDER */

    renderMyFleet(company);

    renderTrucks("ALL");

    showFleetView("my-fleet");

}


/* =========================================================
   MY FLEET
========================================================= */

function renderMyFleet(company) {

    var myFleet =
        document.getElementById("myFleet");


    if (!myFleet) {
        console.error("myFleet NOT FOUND");
        return;
    }


    myFleet.innerHTML = "";


    if (
        !company ||
        !company.fleet ||
        company.fleet.length === 0
    ) {

        var empty =
            document.createElement("div");

        empty.className =
            "empty-fleet";

        empty.textContent =
            fleetTranslate("noTrucks");

        myFleet.appendChild(empty);

        return;
    }


    company.fleet.forEach(
        function (truck) {

            if (!("driverId" in truck)) {
                truck.driverId = null;
            }


            var card =
                document.createElement("div");

            card.className =
                "owned-truck-card";


            /* BRAND */

            var brand =
                document.createElement("div");

            brand.className =
                "truck-brand";

            brand.textContent =
                truck.brand;


            /* NAME */

            var name =
                document.createElement("div");

            name.className =
                "truck-name";

            name.textContent =
                truck.name;


            /* INFO */

            var info =
                document.createElement("div");

            info.className =
                "owned-truck-info";


            addFleetInfo(
                info,
                fleetTranslate("income"),
                truck.driverId
                    ? money(truck.income)
                    : "$0"
            );


            addFleetInfo(
                info,
                fleetTranslate("expenses"),
                truck.driverId
                    ? money(truck.expenses)
                    : "$0"
            );


            addFleetInfo(
                info,
                fleetTranslate("condition"),
                (truck.condition || 0) + "%"
            );

            var activeRoute = (company.routes || []).find(
                function (route) {
                    return (
                        route.truckId === truck.id &&
                        route.status === "active"
                    );
                }
            );

            addFleetInfo(
                info,
                fleetTranslate("status"),
                activeRoute
                    ? fleetTranslate("onRoute")
                    : truck.driverId
                        ? fleetTranslate("working")
                        : fleetTranslate("idle")
            );


            card.appendChild(brand);

            card.appendChild(name);

            card.appendChild(info);


            myFleet.appendChild(card);

        }
    );

}


/* =========================================================
   FLEET INFO
========================================================= */

function addFleetInfo(
    parent,
    label,
    value
) {

    var box =
        document.createElement("div");


    var labelElement =
        document.createElement("span");

    labelElement.textContent =
        label;


    var valueElement =
        document.createElement("strong");

    valueElement.textContent =
        value;


    box.appendChild(labelElement);

    box.appendChild(valueElement);


    parent.appendChild(box);

}


/* =========================================================
   TRUCK MARKET
========================================================= */

function renderTrucks(brand) {

    var truckList =
        document.getElementById("truckList");


    if (!truckList) {
        console.error("truckList NOT FOUND");
        return;
    }


    if (typeof TRUCKS === "undefined") {

        console.error(
            "TRUCKS is not defined."
        );

        return;
    }


    truckList.innerHTML = "";


    var filteredTrucks;


    if (
        !brand ||
        brand === "ALL"
    ) {

        filteredTrucks =
            TRUCKS;

    } else {

        filteredTrucks =
            TRUCKS.filter(
                function (truck) {

                    return (
                        truck.brand ===
                        brand
                    );

                }
            );

    }


    filteredTrucks.forEach(
        function (truck) {

            var card =
                document.createElement("div");

            card.className =
                "truck-card";


            var brandElement =
                document.createElement("div");

            brandElement.className =
                "truck-brand";

            brandElement.textContent =
                truck.brand;


            var nameElement =
                document.createElement("div");

            nameElement.className =
                "truck-name";

            nameElement.textContent =
                truck.name;


            var priceElement =
                document.createElement("div");

            priceElement.className =
                "truck-price";

            priceElement.textContent =
                money(truck.price);


            card.appendChild(
                brandElement
            );

            card.appendChild(
                nameElement
            );

            card.appendChild(
                priceElement
            );


            var buyButton =
                document.createElement("button");

            buyButton.className =
                "buy-truck";

            buyButton.type =
                "button";

            buyButton.textContent =
                fleetTranslate("buyTruckButton");


            buyButton.addEventListener(
                "click",
                function (event) {

                    event.stopPropagation();
                    purchaseTruckFromMarket(
                        truck
                    );

                }
            );


            card.appendChild(
                buyButton
            );


            card.addEventListener(
                "click",
                function () {

                    showTruckDetails(
                        truck
                    );

                }
            );


            truckList.appendChild(
                card
            );

        }
    );


    console.log(
        "TRUCKS RENDERED:",
        filteredTrucks.length
    );

}

function purchaseTruckFromMarket(truck) {

    var company =
        loadGame();


    if (!company) {

        alert(
            fleetTranslate("noSavedGame")
        );

        return false;

    }


    var result =
        buyTruck(
            company,
            truck.id
        );


    if (!result) {
        return false;
    }


    var fleetBalance =
        document.getElementById(
            "fleetBalance"
        );


    if (fleetBalance) {
        fleetBalance.textContent =
            money(company.balance);
    }


    renderMyFleet(
        company
    );


    if (
        typeof updateOffice ===
        "function"
    ) {
        updateOffice(
            company
        );
    }


    if (
        typeof showToast ===
        "function"
    ) {
        showToast(
            fleetTranslate("truckPurchased"),
            "success"
        );
    }


    return true;

}

/* =========================================================
   TRUCK DETAILS
========================================================= */

function showTruckDetails(truck) {
    selectedFleetTruck = truck;

    var details =
        document.getElementById(
            "truckDetails"
        );


    if (!details) {
        console.error("truckDetails NOT FOUND");
        return;
    }


    details.innerHTML = "";


    var brand =
        document.createElement("div");

    brand.className =
        "detail-brand";

    brand.textContent =
        truck.brand;


    var name =
        document.createElement("div");

    name.className =
        "detail-name";

    name.textContent =
        truck.name;


    var stats =
        document.createElement("div");

    stats.className =
        "detail-stats";


    createDetailStat(
        stats,
        fleetTranslate("price"),
        money(truck.price)
    );


    createDetailStat(
        stats,
        fleetTranslate("income"),
        money(truck.income)
    );


    createDetailStat(
        stats,
        fleetTranslate("expenses"),
        money(truck.expenses)
    );


    createDetailStat(
        stats,
        fleetTranslate("condition"),
        (truck.condition || 0) + "%"
    );


    /*
       Optional truck class information.
    */

    if (
        truck.requiredDriverClass ||
        truck.driverClass ||
        truck.class
    ) {

        createDetailStat(
            stats,
            fleetTranslate("requiredDriverClass"),
            truck.requiredDriverClass ||
            truck.driverClass ||
            truck.class
        );

    }


    var buyButton =
        document.createElement("button");

    buyButton.className =
        "buy-truck";

    buyButton.textContent =
        fleetTranslate("buyTruckButton");


    buyButton.addEventListener(
        "click",
        function () {

            var company =
                loadGame();


            if (!company) {

                alert(
                    fleetTranslate("noSavedGame")
                );

                return;

            }


            var result =
                buyTruck(
                    company,
                    truck.id
                );


            if (!result) {
                return;
            }


            /* UPDATE BALANCE */

            var fleetBalance =
                document.getElementById(
                    "fleetBalance"
                );


            if (fleetBalance) {

                fleetBalance.textContent =
                    money(company.balance);

            }


            /* UPDATE MY FLEET */

            renderMyFleet(
                company
            );


            /* UPDATE CEO OFFICE */

            if (
                typeof updateOffice ===
                "function"
            ) {

                updateOffice(
                    company
                );

            }


            /* SUCCESS */

            details.innerHTML = "";


            var success =
                document.createElement(
                    "div"
                );


            success.className =
                "empty-details";


            success.textContent =
                fleetTranslate("truckPurchased");


            details.appendChild(
                success
            );

        }
    );


    details.appendChild(
        brand
    );


    details.appendChild(
        name
    );


    details.appendChild(
        stats
    );


    details.appendChild(
        buyButton
    );

}


/* =========================================================
   DETAIL STAT
========================================================= */

function createDetailStat(
    parent,
    label,
    value
) {

    var stat =
        document.createElement(
            "div"
        );


    stat.className =
        "detail-stat";


    var labelElement =
        document.createElement(
            "span"
        );

    labelElement.textContent =
        label;


    var valueElement =
        document.createElement(
            "strong"
        );

    valueElement.textContent =
        value;


    stat.appendChild(
        labelElement
    );

    stat.appendChild(
        valueElement
    );


    parent.appendChild(
        stat
    );

}


/* =========================================================
   BRAND BUTTONS
========================================================= */

function setupBrandButtons() {

    var buttons =
        document.querySelectorAll(
            ".brand-button[data-brand]"
        );


    buttons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    buttons.forEach(
                        function (item) {

                            item.classList.remove(
                                "active"
                            );

                        }
                    );


                    button.classList.add(
                        "active"
                    );

                    showFleetView(
                        "buy-truck"
                    );

                    renderTrucks(
                        button.dataset.brand
                    );

                }
            );

        }
    );

}

function showFleetView(view) {
    var myFleetSection =
        document.getElementById("myFleetSection");

    var marketSection =
        document.getElementById("truckMarketSection");

    var buttons =
        document.querySelectorAll(
            ".fleet-view-button"
        );

    if (!myFleetSection || !marketSection) {
        return;
    }

    var showMyFleet =
        view === "my-fleet";

    myFleetSection.hidden =
        !showMyFleet;

    marketSection.hidden =
        showMyFleet;

    buttons.forEach(
        function (button) {
            button.classList.toggle(
                "active",
                button.dataset.fleetView === view
            );
        }
    );
}

function setupFleetViewButtons() {
    var buttons =
        document.querySelectorAll(
            ".fleet-view-button"
        );

    buttons.forEach(
        function (button) {
            button.addEventListener(
                "click",
                function () {
                    showFleetView(
                        button.dataset.fleetView
                    );
                }
            );
        }
    );
}


/* =========================================================
   BACK BUTTON
========================================================= */

function setupFleetBackButton() {

    var button =
        document.querySelector(
            ".back-fleet"
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        function (event) {

            event.preventDefault();


            var fleetScreen =
                document.getElementById(
                    "fleetScreen"
                );


            var office =
                document.getElementById(
                    "ceoOffice"
                );


            if (fleetScreen) {

                fleetScreen.classList.remove(
                    "active"
                );

                fleetScreen.style.display =
                    "none";

            }


            if (office) {

                office.classList.add(
                    "active"
                );

                office.style.display =
                    "flex";

            }


            var company =
                loadGame();


            if (
                company &&
                typeof updateOffice ===
                "function"
            ) {

                updateOffice(
                    company
                );

            }

        }
    );

}


/* =========================================================
   FLEET BUTTON
========================================================= */

function setupFleetButton() {

    var button =
        document.querySelector(
            '[data-action="fleet"]'
        );


    if (!button) {

        console.error(
            "FLEET BUTTON NOT FOUND"
        );

        return;
    }


    button.addEventListener(
        "click",
        function (event) {

            event.preventDefault();
            event.stopPropagation();


            var company =
                loadGame();
            

            if (!company) {

                alert(
                    fleetTranslate("noSavedGame")
                );

                return;
            }

            openFleet(
                company
            );

        }
    );

}

function refreshFleetLanguage() {
    var company =
        typeof loadGame === "function"
            ? loadGame()
            : null;

    if (company) {
        renderMyFleet(company);
    }

    var activeBrand =
        document.querySelector(
            ".brand-button[data-brand].active"
        );

    renderTrucks(
        activeBrand
            ? activeBrand.dataset.brand
            : "ALL"
    );

    if (selectedFleetTruck) {
        showTruckDetails(selectedFleetTruck);
    } else {
        var details =
            document.getElementById("truckDetails");

        if (details) {
            details.innerHTML = "";
            var empty =
                document.createElement("div");
            empty.className = "empty-details";
            empty.textContent =
                fleetTranslate("selectTruck");
            details.appendChild(empty);
        }
    }
}


/* =========================================================
   MONEY
========================================================= */

function money(value) {

    if (
        typeof formatMoney ===
        "function"
    ) {

        return formatMoney(
            Number(value) || 0
        );

    }


    return (
        "$" +
        Number(
            value || 0
        ).toLocaleString()
    );

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        setupFleetButton();

        setupBrandButtons();

        setupFleetViewButtons();

        setupFleetBackButton();

        console.log(
            "FLEET INITIALIZED"
        );

    }
);