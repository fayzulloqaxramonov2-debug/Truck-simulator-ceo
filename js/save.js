const SAVE_KEY = "globalEmpireCEO_save";

function saveGame(company) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(company));

  console.log("Game saved.");
}

function loadGame() {
  const savedData = localStorage.getItem(SAVE_KEY);

  if (!savedData) {
    return null;
  }

  try {
    return JSON.parse(savedData);
  } catch (error) {
    console.error("Save data is corrupted.", error);

    return null;
  }
}

function hasSave() {
  return localStorage.getItem(SAVE_KEY) !== null;
}

function deleteSave() {
  localStorage.removeItem(SAVE_KEY);

  console.log("Save deleted.");
}
function saveGame(company, description) {
    const previousCompany = loadGame();
    const previousBalance =
        Number(previousCompany && previousCompany.balance) || 0;
    const currentBalance =
        Number(company && company.balance) || 0;
    const balanceDifference =
        currentBalance - previousBalance;

    if (!Array.isArray(company.financeTransactions)) {
        company.financeTransactions = [];
    }

    if (previousCompany && balanceDifference !== 0) {
        company.financeTransactions.push({
            id:
                Date.now().toString() +
                "-" +
                Math.floor(Math.random() * 1000),
            type:
                balanceDifference > 0
                    ? "income"
                    : "expense",
            amount:
                Math.abs(balanceDifference),
            balanceAfter:
                currentBalance,
            description:
                description ||
                (balanceDifference > 0
                    ? "Money received"
                    : "Money spent"),
            timestamp:
                Date.now()
        });

        company.financeTransactions =
            company.financeTransactions.slice(-100);
    }

    localStorage.setItem(
        "globalEmpireCompany",
        JSON.stringify(company)
    );
}

function loadGame() {
    const data = localStorage.getItem(
        "globalEmpireCompany"
    );

    if (!data) {
        return null;
    }

    try {
        return JSON.parse(data);
    } catch (error) {
        console.error("Save data is corrupted.", error);
        return null;
    }
}

function formatMoney(value) {
    value = Number(value) || 0;

    return "$" + value.toLocaleString("en-US");
}