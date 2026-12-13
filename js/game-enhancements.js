var SAVE_SLOT_PREFIX = "globalEmpireCEO_slot_";
var AUTOSAVE_INTERVAL_MS = 30000;

function showToast(message, type) {
  var container = document.getElementById("toastContainer");

  if (!container) {
    return;
  }

  var toast = document.createElement("div");
  toast.className = "toast " + (type || "success");
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(function () {
    toast.remove();
  }, 3500);
}

function getCurrentCompany() {
  return typeof loadGame === "function" ? loadGame() : null;
}

function autoSaveCompany() {
  var company = getCurrentCompany();

  if (!company || typeof saveGame !== "function") {
    return;
  }

  saveGame(company, "Autosave");
}

function saveToSlot(slotNumber) {
  var company = getCurrentCompany();

  if (!company) {
    showToast("No saved game found.", "error");
    return;
  }

  localStorage.setItem(
    SAVE_SLOT_PREFIX + slotNumber,
    JSON.stringify(company)
  );
  showToast("Saved to slot " + slotNumber + ".");
}

function loadFromSlot(slotNumber) {
  var rawSave = localStorage.getItem(SAVE_SLOT_PREFIX + slotNumber);

  if (!rawSave) {
    showToast("Slot " + slotNumber + " is empty.", "error");
    return;
  }

  try {
    var company = JSON.parse(rawSave);
    localStorage.setItem("globalEmpireCompany", JSON.stringify(company));
    showToast("Loaded slot " + slotNumber + ".");

    if (typeof openOffice === "function") {
      openOffice(company);
    }
  } catch (error) {
    console.error("Slot save is corrupted.", error);
    showToast("Slot save is corrupted.", "error");
  }
}

function resetCurrentSave() {
  if (!window.confirm("Reset the current save?")) {
    return;
  }

  localStorage.removeItem("globalEmpireCompany");
  showToast("Save reset.");
  window.setTimeout(function () {
    window.location.reload();
  }, 400);
}

function deleteCurrentSave() {
  if (!window.confirm("Delete the current save permanently?")) {
    return;
  }

  localStorage.removeItem("globalEmpireCompany");
  showToast("Save deleted.");
  window.setTimeout(function () {
    window.location.reload();
  }, 400);
}

function renderFinanceChart() {
  var canvas = document.getElementById("financeChart");
  var company = getCurrentCompany();

  if (!canvas || !company) {
    return;
  }

  var context = canvas.getContext("2d");
  var transactions = (company.financeTransactions || []).slice(-20);
  var width = canvas.width;
  var height = canvas.height;
  var padding = 34;

  context.clearRect(0, 0, width, height);
  context.fillStyle = "#080d12";
  context.fillRect(0, 0, width, height);

  if (!transactions.length) {
    context.fillStyle = "#94a1af";
    context.font = "14px Arial";
    context.textAlign = "center";
    context.fillText("No finance history", width / 2, height / 2);
    return;
  }

  var values = transactions.map(function (transaction) {
    return Number(transaction.balanceAfter) || 0;
  });
  var minValue = Math.min.apply(null, values);
  var maxValue = Math.max.apply(null, values);
  var range = Math.max(1, maxValue - minValue);

  context.strokeStyle = "#26313c";
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(padding, padding);
  context.lineTo(padding, height - padding);
  context.lineTo(width - padding, height - padding);
  context.stroke();

  context.strokeStyle = "#63c68d";
  context.lineWidth = 3;
  context.beginPath();

  values.forEach(function (value, index) {
    var x =
      padding +
      (index / Math.max(1, values.length - 1)) *
        (width - padding * 2);
    var y =
      height -
      padding -
      ((value - minValue) / range) *
        (height - padding * 2);

    if (index === 0) {
      context.moveTo(x, y);
    } else {
      context.lineTo(x, y);
    }
  });

  context.stroke();
}

function setupSaveSlots() {
  document.querySelectorAll("[data-save-slot]").forEach(function (button) {
    button.addEventListener("click", function () {
      saveToSlot(button.dataset.saveSlot);
    });
  });

  document.querySelectorAll("[data-load-slot]").forEach(function (button) {
    button.addEventListener("click", function () {
      loadFromSlot(button.dataset.loadSlot);
    });
  });

  var resetButton = document.getElementById("resetSaveButton");
  var deleteButton = document.getElementById("deleteSaveButton");

  if (resetButton) {
    resetButton.addEventListener("click", resetCurrentSave);
  }

  if (deleteButton) {
    deleteButton.addEventListener("click", deleteCurrentSave);
  }
}

function setupNotifications() {
  var settings = loadOfficeSettings();
  var notificationControl =
    document.getElementById("settingNotifications");

  if (notificationControl) {
    notificationControl.addEventListener("change", function () {
      if (notificationControl.checked) {
        showToast("Notifications enabled.");
      }
    });
  }

  if (settings.notifications) {
    window.addEventListener("online", function () {
      showToast("Connection restored.");
    });
  }

  var observer = new MutationObserver(function () {
    var notificationsEnabled =
      loadOfficeSettings().notifications;

    if (!notificationsEnabled) {
      return;
    }

    ["contractNotice", "mapNotice"].forEach(function (id) {
      var element = document.getElementById(id);

      if (
        element &&
        element.textContent &&
        element.dataset.lastToast !== element.textContent
      ) {
        element.dataset.lastToast = element.textContent;
        showToast(element.textContent);
      }
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });
}

function setupDriverAssignment() {
  document.addEventListener("click", function (event) {
    var employeeCard =
      event.target.closest(".employee-card, .employee-market-card");

    if (!employeeCard) {
      return;
    }

    setTimeout(function () {
      addDriverAssignmentControls();
    }, 10);
  });
}

function addDriverAssignmentControls() {
  var company = getCurrentCompany();
  var details = document.getElementById("employeeDetails");

  if (!company || !details) {
    return;
  }

  var selectedEmployee =
    window.selectedEmployeeForDetails;

  if (
    !selectedEmployee ||
    selectedEmployee.category !== "DRIVERS"
  ) {
    return;
  }

  var existing =
    details.querySelector("[data-driver-assignment]");

  if (existing) {
    existing.remove();
  }

  var wrapper = document.createElement("div");
  wrapper.dataset.driverAssignment = "true";
  wrapper.className = "driver-assignment";

  var select = document.createElement("select");
  select.className = "driver-truck-select";

  var placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select a truck";
  select.appendChild(placeholder);

  (company.fleet || []).forEach(function (truck) {
    var option = document.createElement("option");
    option.value = truck.id;
    option.textContent = truck.name;
    option.selected =
      selectedEmployee.assignedTruckId === truck.id;
    select.appendChild(option);
  });

  var button = document.createElement("button");
  button.type = "button";
  button.textContent = "Assign to truck";
  button.className = "hire-employee";

  button.addEventListener("click", function () {
    if (!select.value) {
      showToast("Select a truck.", "error");
      return;
    }

    selectedEmployee.assignedTruckId = select.value;
    var truck = (company.fleet || []).find(function (item) {
      return item.id === select.value;
    });

    if (truck) {
      truck.driverId = selectedEmployee.id;
      truck.status = "Working";
    }

    saveGame(company);
    showToast("Driver assigned.");
  });

  wrapper.appendChild(select);
  wrapper.appendChild(button);
  details.appendChild(wrapper);
}

function setupFinanceChart() {
  var reportToggle =
    document.getElementById("financeReportToggle");

  if (reportToggle) {
    reportToggle.addEventListener("click", function () {
      setTimeout(renderFinanceChart, 0);
    });
  }

  window.addEventListener("resize", renderFinanceChart);
}

function setupEnhancements() {
  setupSaveSlots();
  setupNotifications();
  setupDriverAssignment();
  setupFinanceChart();

  window.setInterval(autoSaveCompany, AUTOSAVE_INTERVAL_MS);
  window.addEventListener("beforeunload", autoSaveCompany);
}

document.addEventListener("DOMContentLoaded", setupEnhancements);
