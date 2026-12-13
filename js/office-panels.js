var OFFICE_CONTRACTS = [
  {
    id: "food-tashkent",
    titleKey: "foodContract",
    descriptionKey: "foodContractDescription",
    route: "Tashkent - Samarkand",
    originId: "tashkent",
    destinationId: "samarkand",
    cargoTypeId: "food",
    cargoKg: 10000,
    reward: 85000,
    requiredTrucks: 1,
    requiredTrips: 1,
  },
  {
    id: "electronics",
    titleKey: "electronicsContract",
    descriptionKey: "electronicsContractDescription",
    route: "Bukhara - Tashkent",
    originId: "bukhara",
    destinationId: "tashkent",
    cargoTypeId: "electronics",
    cargoKg: 3000,
    reward: 120000,
    requiredTrucks: 2,
    requiredTrips: 1,
  },
  {
    id: "construction",
    titleKey: "constructionContract",
    descriptionKey: "constructionContractDescription",
    route: "Namangan - Fergana",
    originId: "namangan",
    destinationId: "fergana",
    cargoTypeId: "construction",
    cargoKg: 25000,
    reward: 150000,
    requiredTrucks: 3,
    requiredTrips: 1,
  },
];

var OFFICE_SETTINGS_KEY = "globalEmpireCEO_settings";
var CONTRACT_MIN_DURATION_DAYS = 10;
var CONTRACT_MAX_DURATION_DAYS = 20;
var CONTRACT_OFFER_DURATION_MS = 5 * 60 * 1000;
var ONE_DAY_MS = 24 * 60 * 60 * 1000;

function getRandomContractDurationMs() {
  var durationDays =
    CONTRACT_MIN_DURATION_DAYS +
    Math.floor(
      Math.random() *
        (CONTRACT_MAX_DURATION_DAYS -
          CONTRACT_MIN_DURATION_DAYS +
          1)
    );

  return durationDays * ONE_DAY_MS;
}
var OFFICE_TRANSLATIONS = {
  en: {
    fleet: "Fleet",
    fleetMenu: "FLEET MENU",
    myFleet: "MY FLEET",
    buyTruck: "BUY TRUCK",
    brands: "BRANDS",
    all: "ALL",
    truckMarket: "TRUCK MARKET",
    truckDetails: "TRUCK DETAILS",
    selectTruck: "Select a truck",
    noTrucks: "No trucks in your fleet",
    income: "Income",
    expenses: "Expenses",
    condition: "Condition",
    status: "Status",
    available: "Available",
    working: "Working",
    managing: "Managing",
    trucking: "TRUCKING",
    none: "NONE",
    onRoute: "On route",
    working: "Working",
    idle: "Idle",
    price: "Price",
    requiredDriverClass: "Required Driver Class",
    buyTruckButton: "BUY TRUCK",
    truckPurchased: "Truck purchased successfully.",
    noSavedGame: "No saved game found.",
    notEnoughMoney: "Not enough money.",
    employees: "Employees",
    employeeMenu: "EMPLOYEE MENU",
    myEmployees: "MY EMPLOYEES",
    hiringMarket: "HIRING MARKET",
    departments: "DEPARTMENTS",
    drivers: "DRIVERS",
    managers: "MANAGERS",
    accountants: "ACCOUNTANTS",
    employeeDetails: "EMPLOYEE DETAILS",
    selectEmployee: "Select an employee",
    noEmployees: "No employees hired",
    salary: "Salary",
    experience: "Experience",
    driverClass: "Driver Class",
    managementCapacity: "Management Capacity",
    department: "Department",
    accountingCapacity: "Accounting Capacity",
    hiringCost: "Hiring Cost",
    workers: "Workers",
    classLabel: "Class",
    management: "Management",
    reports: "Reports",
    hireEmployee: "HIRE EMPLOYEE",
    managingTrucking: "MANAGING TRUCKING",
    assignToTrucking: "ASSIGN TO TRUCKING",
    employeePurchased: "Employee hired successfully.",
    contracts: "Contracts",
    finance: "Finance",
    worldMap: "World Map",
    settings: "Settings",
    backOffice: "← OFFICE",
    financeTitle: "FINANCE",
    financeSubtitle: "Company money overview",
    currentBalance: "Current balance",
    totalIncome: "Total income",
    totalExpenses: "Total expenses",
    netProfit: "Net profit",
    financialSummary: "Financial summary",
    financeSummaryTemplate:
      "{company} currently has {balance} in available funds.",
    moneyReport: "Money report",
    moneyReportHint: "See when money entered or left your company.",
    showReport: "Show report",
    hideReport: "Hide report",
    noTransactions: "No money movement recorded yet.",
    moneyReceived: "Money received",
    moneySpent: "Money spent",
    contractCompleted: "Contract completed",
    contractsTitle: "CONTRACTS",
    contractsSubtitle: "Available and active cargo contracts",
    availableContracts: "AVAILABLE CONTRACTS",
    activeContracts: "ACTIVE CONTRACTS",
    noActiveContracts: "No active contracts.",
    noAvailableContracts: "No available contracts.",
    needsTrucks: "Requires {count} truck(s). You have {owned}.",
    acceptContract: "Accept contract",
    completeContract: "Complete contract",
    dispatchContract: "Dispatch manually",
    onDelivery: "On delivery",
    rewardPerTrip: "Reward per trip",
    requiredTrip: "1 delivery required",
    contractPenalty: "Contract penalty and lawsuit",
    offerExpires: "Offer expires in",
    contractExpires: "Contract expires in",
    contractExpired: "Contract expired",
    foodContract: "Food delivery",
    foodContractDescription:
      "Deliver fresh food to a regional partner.",
    electronicsContract: "Electronic cargo",
    electronicsContractDescription:
      "Transport high-value electronics safely.",
    constructionContract: "Construction materials",
    constructionContractDescription:
      "Supply a large building project.",
    settingsTitle: "SETTINGS",
    settingsSubtitle: "Personalize your game",
    gameOptions: "Game options",
    soundEffects: "Sound effects",
    soundEffectsHint: "Play interface sounds",
    soundVolume: "Sound volume",
    volume: "Volume",
    saveSlots: "Save slots",
    save: "Save",
    load: "Load",
    saveManagement: "Save management",
    resetSave: "Reset save",
    deleteSave: "Delete save",
    notifications: "Notifications",
    notificationsHint: "Show delivery and contract alerts",
    compactInterface: "Compact interface",
    compactInterfaceHint: "Use tighter spacing on smaller screens",
    display: "Display",
    language: "Language",
    english: "English",
    uzbek: "Uzbek",
    russian: "Russian",
  },
  uz: {
    fleet: "Avtopark",
    fleetMenu: "AVTOPARK MENYUSI",
    myFleet: "MENING AVTOPARKIM",
    buyTruck: "YUK MASHINASI SOTIB OLISH",
    brands: "BRENDLAR",
    all: "BARCHASI",
    truckMarket: "YUK MASHINALARI BOZORI",
    truckDetails: "YUK MASHINASI MA'LUMOTLARI",
    selectTruck: "Yuk mashinasini tanlang",
    noTrucks: "Avtoparkda yuk mashinalari yo'q",
    income: "Kirim",
    expenses: "Chiqim",
    condition: "Holati",
    status: "Holat",
    available: "Mavjud",
    working: "Ishlamoqda",
    managing: "Boshqaryapti",
    trucking: "AVTOPARK",
    none: "YO'Q",
    onRoute: "Reysda",
    working: "Ishlamoqda",
    idle: "Bo'sh",
    price: "Narx",
    requiredDriverClass: "Kerakli haydovchi sinfi",
    buyTruckButton: "YUK MASHINASI SOTIB OLISH",
    truckPurchased: "Yuk mashinasi muvaffaqiyatli sotib olindi.",
    noSavedGame: "Saqlangan o'yin topilmadi.",
    notEnoughMoney: "Pul yetarli emas.",
    employees: "Xodimlar",
    employeeMenu: "XODIMLAR MENYUSI",
    myEmployees: "MENING XODIMLARIM",
    hiringMarket: "XODIMLAR BOZORI",
    departments: "BO'LIMLAR",
    drivers: "HAYDOVCHILAR",
    managers: "MENEJERLAR",
    accountants: "BUXGALTERLAR",
    employeeDetails: "XODIM MA'LUMOTLARI",
    selectEmployee: "Xodimni tanlang",
    noEmployees: "Xodimlar yollanmagan",
    salary: "Maosh",
    experience: "Tajriba",
    driverClass: "Haydovchi sinfi",
    managementCapacity: "Boshqarish hajmi",
    department: "Bo'lim",
    accountingCapacity: "Buxgalteriya hajmi",
    hiringCost: "Yollash narxi",
    workers: "Xodimlar",
    classLabel: "Sinf",
    management: "Boshqarish",
    reports: "Hisobotlar",
    hireEmployee: "XODIMNI YOLLASH",
    managingTrucking: "AVTOPARKNI BOSHQARYAPTI",
    assignToTrucking: "AVTOPARKKA TAYINLASH",
    employeePurchased: "Xodim muvaffaqiyatli yollandi.",
    contracts: "Shartnomalar",
    finance: "Moliya",
    worldMap: "Jahon xaritasi",
    settings: "Sozlamalar",
    backOffice: "← OFIS",
    financeTitle: "MOLIYA",
    financeSubtitle: "Kompaniya pul mablag'lari",
    currentBalance: "Joriy balans",
    totalIncome: "Jami kirim",
    totalExpenses: "Jami chiqim",
    netProfit: "Sof foyda",
    financialSummary: "Moliyaviy hisobot",
    financeSummaryTemplate:
      "{company} kompaniyasida {balance} mavjud.",
    moneyReport: "Pul harakatlari",
    moneyReportHint: "Pul qachon kelgan yoki ketganini ko'ring.",
    showReport: "Hisobotni ko'rsatish",
    hideReport: "Hisobotni yopish",
    noTransactions: "Hali pul harakati yozilmagan.",
    moneyReceived: "Pul keldi",
    moneySpent: "Pul ketdi",
    contractCompleted: "Shartnoma bajarildi",
    contractsTitle: "SHARTNOMALAR",
    contractsSubtitle: "Mavjud va faol yuk shartnomalari",
    availableContracts: "MAVJUD SHARTNOMALAR",
    activeContracts: "FAOL SHARTNOMALAR",
    noActiveContracts: "Faol shartnoma yo'q.",
    noAvailableContracts: "Mavjud shartnoma yo'q.",
    needsTrucks:
      "{count} ta yuk mashinasi kerak. Sizda {owned} ta bor.",
    acceptContract: "Shartnomani qabul qilish",
    completeContract: "Shartnomani bajarish",
    dispatchContract: "Qo'l bilan yuborish",
    onDelivery: "Yetkazilmoqda",
    rewardPerTrip: "Har bir reys uchun narx",
    requiredTrip: "1 marta yetkazish kerak",
    contractPenalty: "Shartnoma jarima va sud",
    offerExpires: "Taklif muddati",
    contractExpires: "Shartnoma muddati",
    contractExpired: "Shartnoma muddati tugadi",
    foodContract: "Oziq-ovqat yetkazish",
    foodContractDescription:
      "Hududiy hamkorga oziq-ovqat yetkazish.",
    electronicsContract: "Elektronika yuklari",
    electronicsContractDescription:
      "Qimmatbaho elektronika yukini xavfsiz yetkazish.",
    constructionContract: "Qurilish materiallari",
    constructionContractDescription:
      "Katta qurilish loyihasini ta'minlash.",
    settingsTitle: "SOZLAMALAR",
    settingsSubtitle: "O'yinni shaxsiylashtirish",
    gameOptions: "O'yin sozlamalari",
    soundEffects: "Ovoz effektlari",
    soundEffectsHint: "Interfeys ovozlarini ijro etish",
    soundVolume: "Ovoz balandligi",
    volume: "Balandlik",
    saveSlots: "Saqlash slotlari",
    save: "Saqlash",
    load: "Yuklash",
    saveManagement: "Saqlash boshqaruvi",
    resetSave: "Saqlashni tiklash",
    deleteSave: "Saqlashni o'chirish",
    notifications: "Bildirishnomalar",
    notificationsHint: "Yetkazish va shartnoma bildirishnomalari",
    compactInterface: "Ixcham interfeys",
    compactInterfaceHint: "Kichik ekranda kam joy ishlatish",
    display: "Ko'rinish",
    language: "Til",
    english: "Ingliz tili",
    uzbek: "O'zbek tili",
    russian: "Rus tili",
  },
  ru: {
    fleet: "Автопарк",
    fleetMenu: "МЕНЮ АВТОПАРКА",
    myFleet: "МОЙ АВТОПАРК",
    buyTruck: "КУПИТЬ ГРУЗОВИК",
    brands: "БРЕНДЫ",
    all: "ВСЕ",
    truckMarket: "РЫНОК ГРУЗОВИКОВ",
    truckDetails: "ДЕТАЛИ ГРУЗОВИКА",
    selectTruck: "Выберите грузовик",
    noTrucks: "В вашем автопарке нет грузовиков",
    income: "Доход",
    expenses: "Расходы",
    condition: "Состояние",
    status: "Статус",
    available: "Доступен",
    working: "Работает",
    managing: "Управляет",
    trucking: "АВТОПАРК",
    none: "НЕТ",
    onRoute: "В рейсе",
    working: "Работает",
    idle: "Свободен",
    price: "Цена",
    requiredDriverClass: "Требуемый класс водителя",
    buyTruckButton: "КУПИТЬ ГРУЗОВИК",
    truckPurchased: "Грузовик успешно куплен.",
    noSavedGame: "Сохраненная игра не найдена.",
    notEnoughMoney: "Недостаточно денег.",
    employees: "Сотрудники",
    employeeMenu: "МЕНЮ СОТРУДНИКОВ",
    myEmployees: "МОИ СОТРУДНИКИ",
    hiringMarket: "РЫНОК СОТРУДНИКОВ",
    departments: "ОТДЕЛЫ",
    drivers: "ВОДИТЕЛИ",
    managers: "МЕНЕДЖЕРЫ",
    accountants: "БУХГАЛТЕРЫ",
    employeeDetails: "ДЕТАЛИ СОТРУДНИКА",
    selectEmployee: "Выберите сотрудника",
    noEmployees: "Сотрудники не наняты",
    salary: "Зарплата",
    experience: "Опыт",
    driverClass: "Класс водителя",
    managementCapacity: "Управленческая емкость",
    department: "Отдел",
    accountingCapacity: "Бухгалтерская емкость",
    hiringCost: "Стоимость найма",
    workers: "Сотрудники",
    classLabel: "Класс",
    management: "Управление",
    reports: "Отчеты",
    hireEmployee: "НАНЯТЬ СОТРУДНИКА",
    managingTrucking: "УПРАВЛЯЕТ АВТОПАРКОМ",
    assignToTrucking: "НАЗНАЧИТЬ В АВТОПАРК",
    employeePurchased: "Сотрудник успешно нанят.",
    contracts: "Контракты",
    finance: "Финансы",
    worldMap: "Карта мира",
    settings: "Настройки",
    backOffice: "← ОФИС",
    financeTitle: "ФИНАНСЫ",
    financeSubtitle: "Денежные средства компании",
    currentBalance: "Текущий баланс",
    totalIncome: "Всего доходов",
    totalExpenses: "Всего расходов",
    netProfit: "Чистая прибыль",
    financialSummary: "Финансовый отчет",
    financeSummaryTemplate:
      "У компании {company} доступно {balance}.",
    moneyReport: "Движение денег",
    moneyReportHint: "Когда деньги поступили или были потрачены.",
    showReport: "Показать отчет",
    hideReport: "Скрыть отчет",
    noTransactions: "Движений денег пока нет.",
    moneyReceived: "Деньги поступили",
    moneySpent: "Деньги потрачены",
    contractCompleted: "Контракт выполнен",
    contractsTitle: "КОНТРАКТЫ",
    contractsSubtitle: "Доступные и активные грузовые контракты",
    availableContracts: "ДОСТУПНЫЕ КОНТРАКТЫ",
    activeContracts: "АКТИВНЫЕ КОНТРАКТЫ",
    noActiveContracts: "Активных контрактов нет.",
    noAvailableContracts: "Доступных контрактов нет.",
    needsTrucks:
      "Требуется {count} грузовик(ов). У вас {owned}.",
    acceptContract: "Принять контракт",
    completeContract: "Завершить контракт",
    dispatchContract: "Отправить вручную",
    onDelivery: "В доставке",
    rewardPerTrip: "Оплата за рейс",
    requiredTrip: "Требуется 1 доставка",
    contractPenalty: "Штраф и судебное дело",
    offerExpires: "Предложение истекает через",
    contractExpires: "Контракт истекает через",
    contractExpired: "Срок контракта истек",
    foodContract: "Доставка продуктов",
    foodContractDescription:
      "Доставить продукты региональному партнеру.",
    electronicsContract: "Электронный груз",
    electronicsContractDescription:
      "Безопасно доставить ценный электронный груз.",
    constructionContract: "Строительные материалы",
    constructionContractDescription:
      "Поставить материалы для крупного проекта.",
    settingsTitle: "НАСТРОЙКИ",
    settingsSubtitle: "Настройте свою игру",
    gameOptions: "Параметры игры",
    soundEffects: "Звуковые эффекты",
    soundEffectsHint: "Воспроизводить звуки интерфейса",
    soundVolume: "Громкость звука",
    volume: "Громкость",
    saveSlots: "Слоты сохранения",
    save: "Сохранить",
    load: "Загрузить",
    saveManagement: "Управление сохранением",
    resetSave: "Сбросить сохранение",
    deleteSave: "Удалить сохранение",
    notifications: "Уведомления",
    notificationsHint: "Показывать уведомления о доставке и контрактах",
    compactInterface: "Компактный интерфейс",
    compactInterfaceHint: "Меньше отступов на маленьких экранах",
    display: "Отображение",
    language: "Язык",
    english: "Английский",
    uzbek: "Узбекский",
    russian: "Русский",
  },
};

function formatPanelMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

function translate(key) {
  var language =
    document.documentElement.lang &&
    OFFICE_TRANSLATIONS[document.documentElement.lang]
      ? document.documentElement.lang
      : "en";

  return OFFICE_TRANSLATIONS[language][key] || key;
}

function applyOfficeLanguage(language) {
  var selectedLanguage = OFFICE_TRANSLATIONS[language]
    ? language
    : "en";

  document.documentElement.lang = selectedLanguage;
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    var key = element.dataset.i18n;
    var translation =
      OFFICE_TRANSLATIONS[selectedLanguage][key];

    if (translation) {
      element.textContent = translation;
    }
  });

  if (typeof refreshFleetLanguage === "function") {
    refreshFleetLanguage();
  }

  if (typeof refreshEmployeesLanguage === "function") {
    refreshEmployeesLanguage();
  }

  if (document.getElementById("financeScreen").classList.contains("active")) {
    updateFinancePanel();
    var reportPanel =
      document.getElementById("financeReportPanel");
    var reportToggle =
      document.getElementById("financeReportToggle");

    reportToggle.textContent = translate(
      reportPanel.hidden ? "showReport" : "hideReport"
    );
  }

  if (
    document.getElementById("contractsScreen").classList.contains("active")
  ) {
    updateContractsPanel();
  }
}

function getOfficeCompany() {
  return typeof loadGame === "function" ? loadGame() : null;
}

function openOfficePanel(panelId) {
  var panel = document.getElementById(panelId);
  var office = document.getElementById("ceoOffice");

  if (!panel || !office) {
    return;
  }

  office.classList.remove("active");
  office.style.display = "none";
  panel.classList.add("active");
  panel.style.display = "flex";

  if (panelId === "financeScreen") {
    updateFinancePanel();
  } else if (panelId === "contractsScreen") {
    updateContractsPanel();
  } else if (panelId === "settingsScreen") {
    updateSettingsPanel();
  }
}

function closeOfficePanel(panelId) {
  var panel = document.getElementById(panelId);
  var office = document.getElementById("ceoOffice");

  if (!panel || !office) {
    return;
  }

  panel.classList.remove("active");
  panel.style.display = "none";
  office.classList.add("active");
  office.style.display = "flex";
}

function updateFinancePanel() {
  var company = getOfficeCompany();

  if (!company) {
    return;
  }

  var balance = Number(company.balance) || 0;
  var income = Number(company.income) || 0;
  var expenses = Number(company.expenses) || 0;
  var profit = income - expenses;

  document.getElementById("financeBalance").textContent =
    formatPanelMoney(balance);
  document.getElementById("financeCurrentBalance").textContent =
    formatPanelMoney(balance);
  document.getElementById("financeIncome").textContent =
    formatPanelMoney(income);
  document.getElementById("financeExpenses").textContent =
    formatPanelMoney(expenses);
  document.getElementById("financeProfit").textContent =
    formatPanelMoney(profit);
  document.getElementById("financeSummary").textContent =
    translate("financeSummaryTemplate")
      .replace("{company}", company.companyName)
      .replace("{balance}", formatPanelMoney(balance));

  renderFinanceReport(company.financeTransactions || []);
}

function renderFinanceReport(transactions) {
  var reportList = document.getElementById("financeReportList");
  reportList.innerHTML = "";

  if (!transactions.length) {
    reportList.innerHTML =
      '<p class="utility-empty">' +
      translate("noTransactions") +
      "</p>";
    return;
  }

  transactions
    .slice()
    .reverse()
    .forEach(function (transaction) {
      var item = document.createElement("article");
      var isIncome = transaction.type === "income";
      var date = new Date(transaction.timestamp);
      var description =
        translateTransactionDescription(transaction.description);

      item.className = "finance-report-item";
      item.innerHTML =
        '<div><strong>' +
        description +
        "</strong><span>" +
        date.toLocaleString(document.documentElement.lang) +
        "</span></div><strong class=\"" +
        (isIncome ? "income" : "expense") +
        "\">" +
        (isIncome ? "+" : "-") +
        formatPanelMoney(transaction.amount) +
        "</strong>";
      reportList.appendChild(item);
    });
}

function translateTransactionDescription(description) {
  var translations = {
    "Money received": "moneyReceived",
    "Money spent": "moneySpent",
    "Contract completed": "contractCompleted",
  };

  return translate(translations[description] || description);
}

function updateContractsPanel() {
  var company = getOfficeCompany();

  if (!company) {
    return;
  }

  document.getElementById("contractsBalance").textContent =
    formatPanelMoney(company.balance);

  var contractStateChanged = ensureContractOffers(company);
  contractStateChanged =
    removeExpiredContracts(company) || contractStateChanged;

  if (contractStateChanged) {
    saveGame(company);
  }

  var activeContracts = Array.isArray(company.contracts)
    ? company.contracts
    : [];
  var availableContainer = document.getElementById("availableContracts");
  var activeContainer = document.getElementById("activeContracts");

  availableContainer.innerHTML = "";
  activeContainer.innerHTML = "";

  var availableContractIds =
    company.contractOffers && company.contractOffers.contractIds
      ? company.contractOffers.contractIds
      : [];

  OFFICE_CONTRACTS.forEach(function (contract) {
    var isActive = activeContracts.some(function (item) {
      return item.id === contract.id;
    });

    if (
      isActive ||
      availableContractIds.indexOf(contract.id) === -1
    ) {
      return;
    }

    var card = createContractCard(
      contract,
      "available",
      company.contractOffers.expiresAt
    );
    availableContainer.appendChild(card);
  });

  if (!availableContainer.children.length) {
    availableContainer.innerHTML =
      '<p class="utility-empty">' +
      translate("noAvailableContracts") +
      "</p>";
  }

  if (activeContracts.length === 0) {
    activeContainer.innerHTML =
      '<p class="utility-empty">' +
      translate("noActiveContracts") +
      "</p>";
    return;
  }

  activeContracts.forEach(function (contract) {
    var contractTemplate =
      OFFICE_CONTRACTS.find(function (item) {
        return item.id === contract.id;
      }) || contract;
    var contractDetails = Object.assign({}, contractTemplate, contract);

    activeContainer.appendChild(
      createContractCard(
        contractDetails,
        "active",
        contract.expiresAt
      )
    );
  });
}

function createContractCard(contract, mode, expiresAt) {
  var card = document.createElement("article");
  card.className = "contract-card";
  card.innerHTML =
    "<h3>" +
    translate(contract.titleKey || contract.title) +
    "</h3><p>" +
    translate(contract.descriptionKey || contract.description) +
    "</p><div class=\"contract-meta\"><span>" +
    contract.route +
    "</span><strong>" +
    formatPanelMoney(contract.reward) +
    "</strong></div>";

  var timer = document.createElement("p");
  timer.className = "contract-time";
  timer.dataset.expiresAt = String(expiresAt);
  timer.textContent =
    translate(mode === "active" ? "contractExpires" : "offerExpires") +
    " " +
    formatRemainingTime(expiresAt - Date.now());
  card.appendChild(timer);

  if (mode === "available") {
    var tripRequirement = document.createElement("p");
    tripRequirement.className = "contract-requirement";
    tripRequirement.textContent =
      translate("rewardPerTrip") +
      ": " +
      formatPanelMoney(contract.reward) +
      " · " +
      translate("requiredTrip");
    card.appendChild(tripRequirement);
  }

  if (mode === "available") {
    var requirement = document.createElement("p");
    requirement.className = "contract-requirement";
    requirement.textContent =
      translate("needsTrucks")
        .replace("{count}", contract.requiredTrucks)
        .replace("{owned}", getFleetTruckCount());
    card.appendChild(requirement);
  }

  if (mode === "available" || mode === "active") {
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = translate(
      mode === "active"
        ? contract.dispatchedAt
          ? "onDelivery"
          : "dispatchContract"
        : "acceptContract"
    );
    button.dataset.contractId = contract.id;
    button.dataset.contractAction = mode;

    if (
      mode === "available" &&
      getFleetTruckCount() < contract.requiredTrucks
    ) {
      button.disabled = true;
    }

    if (mode === "active" && contract.dispatchedAt) {
      button.disabled = true;
    }

    card.appendChild(button);
  }

  return card;
}

function acceptContract(contractId) {
  var company = getOfficeCompany();

  if (!company) {
    return;
  }

  var contract = OFFICE_CONTRACTS.find(function (item) {
    return item.id === contractId;
  });

  if (!contract) {
    return;
  }

  if (getFleetTruckCount() < contract.requiredTrucks) {
    updateContractsPanel();
    return;
  }

  if (!Array.isArray(company.contracts)) {
    company.contracts = [];
  }

  var alreadyAccepted = company.contracts.some(function (item) {
    return item.id === contractId;
  });

  if (alreadyAccepted) {
    return;
  }

  company.contracts.push({
    id: contract.id,
    titleKey: contract.titleKey,
    descriptionKey: contract.descriptionKey,
    route: contract.route,
    reward: contract.reward,
    requiredTrucks: contract.requiredTrucks,
    requiredTrips: contract.requiredTrips,
    originId: contract.originId,
    destinationId: contract.destinationId,
    cargoTypeId: contract.cargoTypeId,
    cargoKg: contract.cargoKg,
    status: "active",
    acceptedAt: Date.now(),
    expiresAt: Date.now() + getRandomContractDurationMs(),
  });

  company.contractOffers.contractIds =
    company.contractOffers.contractIds.filter(function (id) {
      return id !== contractId;
    });
  saveGame(company);
  updateContractsPanel();
}

function getFleetTruckCount() {
  var company = getOfficeCompany();
  var fleet = company && Array.isArray(company.fleet)
    ? company.fleet
    : [];

  return fleet.length;
}

function dispatchContractByManager(company) {
  if (!company || !Array.isArray(company.contracts)) {
    return false;
  }

  var manager = (company.employees || []).find(function (employee) {
    return (
      employee.category === "MANAGERS" &&
      employee.department === "TRUCKING"
    );
  });

  if (!manager) {
    return false;
  }

  var contract = company.contracts.find(function (item) {
    return !item.dispatchedAt;
  });
  var truck = (company.fleet || []).find(function (item) {
    return item.status !== "On route";
  });

  if (
    !contract ||
    !truck ||
    typeof dispatchContractTrip !== "function"
  ) {
    return false;
  }

  return dispatchContractTrip(
    company,
    contract,
    truck,
    "manager"
  );
}

function ensureContractOffers(company) {
  var now = Date.now();
  var changed = false;

  if (
    !company.contractOffers ||
    !Array.isArray(company.contractOffers.contractIds) ||
    company.contractOffers.contractIds.length === 0 ||
    Number(company.contractOffers.expiresAt) <= now
  ) {
    company.contractOffers = {
      contractIds: getRandomContractOfferIds(company),
      expiresAt: now + CONTRACT_OFFER_DURATION_MS,
    };
    changed = true;
  }

  return changed;
}

function getRandomContractOfferIds(company) {
  var activeIds = (company.contracts || []).map(function (contract) {
    return contract.id;
  });
  var availableIds = OFFICE_CONTRACTS.map(function (contract) {
    return contract.id;
  }).filter(function (id) {
    return activeIds.indexOf(id) === -1;
  });

  for (var index = availableIds.length - 1; index > 0; index -= 1) {
    var randomIndex = Math.floor(Math.random() * (index + 1));
    var temporary = availableIds[index];
    availableIds[index] = availableIds[randomIndex];
    availableIds[randomIndex] = temporary;
  }

  return availableIds.slice(0, Math.min(2, availableIds.length));
}

function removeExpiredContracts(company) {
  var now = Date.now();
  var changed = false;

  if (!Array.isArray(company.contracts)) {
    company.contracts = [];
    return true;
  }

  company.contracts = company.contracts.filter(function (contract) {
    var acceptedAt = Number(contract.acceptedAt) || now;
    var expiresAt =
      Number(contract.expiresAt) ||
      acceptedAt + getRandomContractDurationMs();

    if (!contract.expiresAt) {
      contract.expiresAt = expiresAt;
      changed = true;
    }

    if (expiresAt <= now) {
      changed = true;
      applyContractPenalty(company, contract);

      if (
        company.contractOffers &&
        Number(company.contractOffers.expiresAt) > now &&
        company.contractOffers.contractIds.indexOf(contract.id) === -1
      ) {
        company.contractOffers.contractIds.push(contract.id);
      }

      return false;
    }

    return true;
  });

  return changed;
}

function applyContractPenalty(company, contract) {
  var reward = Number(contract.reward) || 0;
  var fine = Math.max(25000, Math.round(reward * 0.25));

  company.balance =
    Math.max(0, (Number(company.balance) || 0) - fine);
  company.expenses =
    (Number(company.expenses) || 0) + fine;
  company.lawsuits =
    (Number(company.lawsuits) || 0) + 1;

  if (!Array.isArray(company.legalCases)) {
    company.legalCases = [];
  }

  company.legalCases.push({
    contractId: contract.id,
    reason: "Contract deadline missed",
    fine: fine,
    timestamp: Date.now(),
  });
  company.legalCases = company.legalCases.slice(-50);

  if (!Array.isArray(company.contractHistory)) {
    company.contractHistory = [];
  }

  company.contractHistory.push({
    contractId: contract.id,
    status: "expired",
    penalty: fine,
    timestamp: Date.now(),
  });
  company.contractHistory =
    company.contractHistory.slice(-50);

  if (
    typeof showContractPenaltyNotice === "function"
  ) {
    showContractPenaltyNotice(fine);
  }
}

function showContractPenaltyNotice(fine) {
  var notice = document.getElementById("contractNotice");

  if (!notice) {
    return;
  }

  notice.textContent =
    translate("contractPenalty") +
    ": " +
    formatPanelMoney(fine);
}

function formatRemainingTime(milliseconds) {
  var totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
  var days = Math.floor(totalSeconds / 86400);
  var hours = Math.floor((totalSeconds % 86400) / 3600);
  var minutes = Math.floor((totalSeconds % 3600) / 60);
  var seconds = totalSeconds % 60;

  if (days > 0) {
    return (
      days +
      "d " +
      String(hours).padStart(2, "0") +
      ":" +
      String(minutes).padStart(2, "0") +
      ":" +
      String(seconds).padStart(2, "0")
    );
  }

  return (
    String(hours).padStart(2, "0") +
    ":" +
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0")
  );
}

function refreshContractTimers() {
  var now = Date.now();
  var needsPanelUpdate = false;
  var company = getOfficeCompany();

  if (
    company &&
    typeof refreshWorldMap === "function"
  ) {
    refreshWorldMap(company, now);
  }

  document.querySelectorAll("[data-expires-at]").forEach(function (timer) {
    var expiresAt = Number(timer.dataset.expiresAt);
    var remaining = expiresAt - now;

    if (remaining <= 0) {
      timer.textContent = translate("contractExpired");
      needsPanelUpdate = true;
      return;
    }

    var isActive = timer.closest(".contract-card")
      .querySelector("[data-contract-action='active']");

    timer.textContent =
      translate(isActive ? "contractExpires" : "offerExpires") +
      " " +
      formatRemainingTime(remaining);
  });

  if (needsPanelUpdate) {
    updateContractsPanel();
  }
}

function openContractDispatch(contractId) {
  var company = getOfficeCompany();

  if (!company || !Array.isArray(company.contracts)) {
    return;
  }

  var contractIndex = company.contracts.findIndex(function (item) {
    return item.id === contractId;
  });

  if (contractIndex === -1) {
    return;
  }

  var contract = company.contracts[contractIndex];

  if (contract.dispatchedAt) {
    return;
  }

  window.pendingContractDispatchId = contractId;
  openWorldMap(company);
}

function updateSettingsPanel() {
  var company = getOfficeCompany();
  var settings = loadOfficeSettings();

  if (company) {
    document.getElementById("settingsBalance").textContent =
      formatPanelMoney(company.balance);
  }

  document.getElementById("settingSound").checked = settings.sound;
  document.getElementById("settingNotifications").checked =
    settings.notifications;
  document.getElementById("settingCompact").checked = settings.compact;
  document.getElementById("settingLanguage").value = settings.language;
  document.getElementById("settingVolume").value =
    settings.volume;
  document.body.classList.toggle("compact-interface", settings.compact);
  applyOfficeLanguage(settings.language);
}

function loadOfficeSettings() {
  var defaults = {
    sound: true,
    notifications: true,
    compact: false,
    language: "en",
    volume: 60,
  };

  try {
    return Object.assign(
      defaults,
      JSON.parse(localStorage.getItem(OFFICE_SETTINGS_KEY) || "{}")
    );
  } catch (error) {
    console.error("Settings data is corrupted.", error);
    return defaults;
  }
}

function playOfficeSound(type) {
  var settings = loadOfficeSettings();
  var AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!settings.sound || !AudioContextClass) {
    return;
  }

  var context = new AudioContextClass();
  var oscillator = context.createOscillator();
  var gain = context.createGain();
  var now = context.currentTime;

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(
    type === "success" ? 620 : 420,
    now
  );
  gain.gain.setValueAtTime(
    (Number(settings.volume) || 60) / 1000,
    now
  );
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.09);
  oscillator.addEventListener("ended", function () {
    context.close();
  });
}

function saveOfficeSettings() {
  var settings = {
    sound: document.getElementById("settingSound").checked,
    notifications: document.getElementById("settingNotifications").checked,
    compact: document.getElementById("settingCompact").checked,
    language: document.getElementById("settingLanguage").value,
    volume: Number(document.getElementById("settingVolume").value),
  };

  localStorage.setItem(OFFICE_SETTINGS_KEY, JSON.stringify(settings));
  document.body.classList.toggle("compact-interface", settings.compact);
  applyOfficeLanguage(settings.language);

  if (settings.sound) {
    playOfficeSound("click");
  }
}

document.querySelectorAll("[data-action]").forEach(function (button) {
  var action = button.dataset.action;

  if (action === "finance" || action === "contracts" || action === "settings") {
    button.addEventListener("click", function () {
      openOfficePanel(action + "Screen");
    });
  }
});

document.querySelectorAll("[data-back-panel]").forEach(function (button) {
  button.addEventListener("click", function () {
    closeOfficePanel(button.dataset.backPanel);
  });
});

document
  .getElementById("financeReportToggle")
  .addEventListener("click", function () {
    var panel = document.getElementById("financeReportPanel");
    var isHidden = panel.hidden;

    panel.hidden = !isHidden;
    this.setAttribute("aria-expanded", String(isHidden));
    this.textContent = translate(isHidden ? "hideReport" : "showReport");
  });

document
  .getElementById("contractsScreen")
  .addEventListener("click", function (event) {
    var button = event.target.closest("[data-contract-id]");

    if (!button) {
      return;
    }

    if (button.dataset.contractAction === "active") {
      openContractDispatch(button.dataset.contractId);
    } else {
      acceptContract(button.dataset.contractId);
    }
  });

document
  .querySelectorAll("#settingSound, #settingNotifications, #settingCompact, #settingLanguage, #settingVolume")
  .forEach(function (control) {
    control.addEventListener("change", saveOfficeSettings);
  });

document.addEventListener("click", function (event) {
  var button = event.target.closest("button");

  if (button) {
    playOfficeSound(
      button.dataset.contractId ? "success" : "click"
    );
  }
});

setInterval(refreshContractTimers, 1000);

var initialOfficeSettings = loadOfficeSettings();
document.body.classList.toggle(
  "compact-interface",
  initialOfficeSettings.compact
);
applyOfficeLanguage(initialOfficeSettings.language);
