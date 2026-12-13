var MAP_CITIES = [
  {
    countryValue: "uzbekistan",
    country: "Uzbekistan",
    cities: [
      { name: "Tashkent", lat: 41.2995, lng: 69.2401 },
      { name: "Samarkand", lat: 39.6542, lng: 66.9597 },
      { name: "Bukhara", lat: 39.7681, lng: 64.4556 },
      { name: "Andijan", lat: 40.7821, lng: 72.3442 },
      { name: "Namangan", lat: 41.0011, lng: 71.6683 },
      { name: "Fergana", lat: 40.3842, lng: 71.7843 }
    ]
  },
  {
    countryValue: "germany",
    country: "Germany",
    cities: [
      { name: "Berlin", lat: 52.5200, lng: 13.4050 },
      { name: "Munich", lat: 48.1351, lng: 11.5820 },
      { name: "Hamburg", lat: 53.5511, lng: 9.9937 },
      { name: "Frankfurt", lat: 50.1109, lng: 8.6821 },
      { name: "Cologne", lat: 50.9375, lng: 6.9603 }
    ]
  },
  {
    countryValue: "usa",
    country: "United States",
    cities: [
      { name: "New York", lat: 40.7128, lng: -74.0060 },
      { name: "Los Angeles", lat: 34.0522, lng: -118.2437 },
      { name: "Chicago", lat: 41.8781, lng: -87.6298 },
      { name: "Houston", lat: 29.7604, lng: -95.3698 },
      { name: "San Francisco", lat: 37.7749, lng: -122.4194 }
    ]
  },
  {
    countryValue: "france",
    country: "France",
    cities: [
      { name: "Paris", lat: 48.8566, lng: 2.3522 },
      { name: "Marseille", lat: 43.2965, lng: 5.3698 },
      { name: "Lyon", lat: 45.7640, lng: 4.8357 },
      { name: "Nice", lat: 43.7102, lng: 7.2620 },
      { name: "Toulouse", lat: 43.6047, lng: 1.4442 }
    ]
  },
  {
    countryValue: "uk",
    country: "United Kingdom",
    cities: [
      { name: "London", lat: 51.5072, lng: -0.1276 },
      { name: "Manchester", lat: 53.4808, lng: -2.2426 },
      { name: "Birmingham", lat: 52.4862, lng: -1.8904 },
      { name: "Edinburgh", lat: 55.9533, lng: -3.1883 },
      { name: "Liverpool", lat: 53.4084, lng: -2.9916 }
    ]
  },
  {
    countryValue: "japan",
    country: "Japan",
    cities: [
      { name: "Tokyo", lat: 35.6762, lng: 139.6503 },
      { name: "Osaka", lat: 34.6937, lng: 135.5023 },
      { name: "Kyoto", lat: 35.0116, lng: 135.7681 },
      { name: "Yokohama", lat: 35.4437, lng: 139.6380 },
      { name: "Nagoya", lat: 35.1815, lng: 136.9066 }
    ]
  }
];

function getAllMapCities() {
  return MAP_CITIES.flatMap(function (country) {
    return country.cities;
  });
}

function normalizeMapCities() {
  getAllMapCities().forEach(function (city) {
    if (!city.id) {
      city.id = city.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    }
  });
}

normalizeMapCities();

var MAP_CARGO_TYPES = [
  {
    id: "food",
    name: "Food",
    defaultKg: 10000,
    payPerKm: 1.6,
    fuelMultiplier: 0.95,
  },
  {
    id: "textiles",
    name: "Textiles",
    defaultKg: 5000,
    payPerKm: 2.1,
    fuelMultiplier: 0.9,
  },
  {
    id: "electronics",
    name: "Electronics",
    defaultKg: 3000,
    payPerKm: 3.5,
    fuelMultiplier: 0.88,
  },
  {
    id: "medicine",
    name: "Medicine",
    defaultKg: 2000,
    payPerKm: 4.2,
    fuelMultiplier: 0.9,
  },
  {
    id: "construction",
    name: "Construction materials",
    defaultKg: 25000,
    payPerKm: 1.4,
    fuelMultiplier: 1.3,
  },
  {
    id: "grain",
    name: "Grain",
    defaultKg: 30000,
    payPerKm: 1.8,
    fuelMultiplier: 1.35,
  },
];

var MAP_CONFIG = {
  gameHourMilliseconds: 60000,
  referenceDistanceKm: 1100,
  referenceDurationHours: 9,
  referenceCargoTons: 10,
  roadDistanceFactor: 1.52,
  baseFuelLitersPer100Km: 32,
  extraFuelLitersPer100KmPerTon: 0.45,
  fuelPricePerLiter: 1.2,
  maximumCargoKg: 30000,
  refreshMilliseconds: 1000,
};

var worldMap = null;
var mapCityMarkers = [];
var mapTripLayers = {};
var mapTruckMarkers = {};

function getMapCity(cityId) {
  return (
    getAllMapCities().find(function (city) {
      return city.id === cityId;
    }) || getAllMapCities()[0]
  );
}

function getTruckCurrentCity(truck) {
  return getMapCity(truck && truck.currentCity).id;
}

function getMapCargoType(cargoTypeId) {
  return (
    MAP_CARGO_TYPES.find(function (cargoType) {
      return cargoType.id === cargoTypeId;
    }) || null
  );
}

function getMapTripDistance(origin, destination) {
  var pair = [origin.id, destination.id].sort().join(":");
  var knownDistances = {
    "tashkent:urgench": 1100,
    "nukus:urgench": 180,
  };

  if (knownDistances[pair]) {
    return knownDistances[pair];
  }

  var toRadians = Math.PI / 180;
  var latitudeDifference = (destination.lat - origin.lat) * toRadians;
  var longitudeDifference = (destination.lng - origin.lng) * toRadians;
  var originLatitude = origin.lat * toRadians;
  var destinationLatitude = destination.lat * toRadians;
  var haversine =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(originLatitude) *
      Math.cos(destinationLatitude) *
      Math.sin(longitudeDifference / 2) ** 2;
  var directDistance =
    6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));

  return Math.max(
    10,
    Math.round((directDistance * MAP_CONFIG.roadDistanceFactor) / 10) * 10,
  );
}

function estimateMapTrip(truck, destinationId, cargoKg, cargoTypeId) {
  var origin = getMapCity(getTruckCurrentCity(truck));
  var destination = getMapCity(destinationId);
  var cargoType = getMapCargoType(cargoTypeId);

  if (!cargoType) {
    return null;
  }

  var cargoTons = cargoKg / 1000;
  var distanceKm = getMapTripDistance(origin, destination);
  var durationHours =
    (distanceKm / MAP_CONFIG.referenceDistanceKm) *
    MAP_CONFIG.referenceDurationHours *
    (1 + (cargoTons - MAP_CONFIG.referenceCargoTons) * 0.01);
  var fuelLiters =
    (distanceKm / 100) *
    (MAP_CONFIG.baseFuelLitersPer100Km +
      cargoTons * MAP_CONFIG.extraFuelLitersPer100KmPerTon) *
    cargoType.fuelMultiplier;
  var fuelCost = Math.ceil(fuelLiters * MAP_CONFIG.fuelPricePerLiter);
  var deliveryPay = Math.round(distanceKm * cargoType.payPerKm);

  return {
    origin: origin,
    destination: destination,
    cargoType: cargoType,
    distanceKm: distanceKm,
    durationHours: durationHours,
    fuelLiters: Math.round(fuelLiters * 10) / 10,
    fuelCost: fuelCost,
    deliveryPay: deliveryPay,
  };
}

function getMapTripProgress(trip, now) {
  var duration = trip.arrivesAt - trip.startedAt;

  if (duration <= 0) {
    return 1;
  }

  return Math.max(0, Math.min(1, (now - trip.startedAt) / duration));
}

function formatMapDuration(hours) {
  var totalMinutes = Math.max(1, Math.round(hours * 60));
  var wholeHours = Math.floor(totalMinutes / 60);
  var minutes = totalMinutes % 60;

  if (!wholeHours) {
    return minutes + " daqiqa";
  }

  return wholeHours + " soat " + minutes + " daqiqa";
}

function formatMapArrival(remainingMilliseconds) {
  var minutes = Math.ceil(
    Math.max(0, remainingMilliseconds) / MAP_CONFIG.gameHourMilliseconds,
  );

  if (minutes < 1) {
    return "yetib kelmoqda";
  }

  return "kelishiga " + minutes + " daqiqa";
}

function setMapNotice(message, type) {
  var notice = document.getElementById("mapNotice");

  if (!notice) {
    return;
  }

  notice.textContent = message || "";
  notice.className = "map-notice" + (type ? " " + type : "");
}

function getActiveTripForTruck(company, truckId) {
  return (company.routes || []).find(function (trip) {
    return trip.status === "active" && trip.truckId === truckId;
  });
}

function renderMapDestinations(company) {
  var truckSelect = document.getElementById("mapTruck");
  var destinationSelect = document.getElementById("mapDestination");

  if (!truckSelect || !destinationSelect) {
    return;
  }

  var selectedTruck = (company.fleet || []).find(function (truck) {
    return truck.id === truckSelect.value;
  });
  var previousDestination = destinationSelect.value;
  destinationSelect.replaceChildren();

  var placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Manzilni tanlang";
  destinationSelect.appendChild(placeholder);

  if (!selectedTruck || getActiveTripForTruck(company, selectedTruck.id)) {
    destinationSelect.disabled = true;
    return;
  }

  destinationSelect.disabled = false;
  var originId = getTruckCurrentCity(selectedTruck);

  getAllMapCities().forEach(function (city) {
    if (city.id === originId) {
      return;
    }

    var option = document.createElement("option");
    option.value = city.id;
    option.textContent = city.name;
    destinationSelect.appendChild(option);
  });

  if (
    previousDestination &&
    Array.from(destinationSelect.options).some(function (option) {
      return option.value === previousDestination;
    })
  ) {
    destinationSelect.value = previousDestination;
  } else {
    destinationSelect.selectedIndex = Math.min(
      1,
      destinationSelect.options.length - 1,
    );
  }
}

function addMapEstimateLine(parent, label, value) {
  var line = document.createElement("div");
  var labelNode = document.createElement("span");
  var valueNode = document.createElement("strong");

  labelNode.textContent = label;
  valueNode.textContent = value;
  line.appendChild(labelNode);
  line.appendChild(valueNode);
  parent.appendChild(line);
}

function renderMapEstimate(company) {
  var estimateElement = document.getElementById("mapEstimate");
  var truckSelect = document.getElementById("mapTruck");
  var destinationSelect = document.getElementById("mapDestination");
  var cargoTypeSelect = document.getElementById("mapCargoType");
  var cargoInput = document.getElementById("mapCargoWeight");
  var dispatchButton = document.getElementById("dispatchTruck");

  if (
    !estimateElement ||
    !truckSelect ||
    !destinationSelect ||
    !cargoTypeSelect ||
    !cargoInput
  ) {
    return;
  }

  estimateElement.replaceChildren();
  var truck = (company.fleet || []).find(function (item) {
    return item.id === truckSelect.value;
  });
  var cargoType = getMapCargoType(cargoTypeSelect.value);
  var weight = Number(cargoInput.value);
  var validWeight =
    Number.isFinite(weight) &&
    weight > 0 &&
    weight <= MAP_CONFIG.maximumCargoKg;
  var trip =
    truck && destinationSelect.value && validWeight && cargoType
      ? estimateMapTrip(truck, destinationSelect.value, weight, cargoType.id)
      : null;

  if (!trip) {
    estimateElement.textContent = truck
      ? "Yuk turi, manzil va 1–30 000 kg oralig‘idagi og‘irlikni tanlang."
      : "Reys hisobini ko‘rish uchun mashina tanlang.";

    if (dispatchButton) {
      dispatchButton.disabled = true;
    }

    return;
  }

  addMapEstimateLine(estimateElement, "Cargo type", trip.cargoType.name);
  addMapEstimateLine(
    estimateElement,
    "Direction",
    trip.origin.name + " → " + trip.destination.name,
  );
  addMapEstimateLine(
    estimateElement,
    "Approximate distance",
    trip.distanceKm.toLocaleString("uz-UZ") + " km",
  );
  addMapEstimateLine(
    estimateElement,
    "Estimated arrival time",
    formatMapDuration(trip.durationHours),
  );
  addMapEstimateLine(
    estimateElement,
    "Fuel · " + trip.cargoType.fuelMultiplier + "x consumption",
    trip.fuelLiters.toLocaleString("uz-UZ") +
      " L · " +
      formatMoney(trip.fuelCost),
  );
  addMapEstimateLine(
    estimateElement,
    "Delivery fee",
    formatMoney(trip.deliveryPay),
  );

  if (dispatchButton) {
    dispatchButton.disabled = false;
  }
}

function renderMapTripForm(company) {
  var truckSelect = document.getElementById("mapTruck");

  if (!truckSelect) {
    return;
  }

  var previousTruckId = truckSelect.value;
  truckSelect.replaceChildren();
  var trucks = company.fleet || [];
  var availableTrucks = trucks.filter(function (truck) {
    return !getActiveTripForTruck(company, truck.id);
  });

  if (!trucks.length) {
    var emptyOption = document.createElement("option");
    emptyOption.value = "";
    emptyOption.textContent = "Avval Fleet’dan mashina xarid qiling";
    truckSelect.appendChild(emptyOption);
    truckSelect.disabled = true;
  } else if (!availableTrucks.length) {
    var busyOption = document.createElement("option");
    busyOption.value = "";
    busyOption.textContent = "Barcha mashinalar reysda";
    truckSelect.appendChild(busyOption);
    truckSelect.disabled = true;
  } else {
    truckSelect.disabled = false;

    availableTrucks.forEach(function (truck) {
      var option = document.createElement("option");
      option.value = truck.id;
      option.textContent =
        truck.name + " · " + getMapCity(getTruckCurrentCity(truck)).name;
      truckSelect.appendChild(option);
    });

    if (
      previousTruckId &&
      availableTrucks.some(function (truck) {
        return truck.id === previousTruckId;
      })
    ) {
      truckSelect.value = previousTruckId;
    }
  }

  renderMapDestinations(company);
  renderMapEstimate(company);
}

function createMapTripCard(trip, now) {
  var card = document.createElement("article");
  card.className = "map-route-card";

  var truckTitle = document.createElement("strong");
  truckTitle.textContent = trip.truckName;
  card.appendChild(truckTitle);

  var routeLine = document.createElement("span");
  routeLine.textContent =
    getMapCity(trip.originId).name +
    " → " +
    getMapCity(trip.destinationId).name +
    " · " +
    Number(trip.distanceKm).toLocaleString("uz-UZ") +
    " km";
  card.appendChild(routeLine);

  var cargoLine = document.createElement("span");
  cargoLine.textContent =
    (trip.cargoName || "Yuk") +
    " · " +
    Number(trip.cargoKg).toLocaleString("uz-UZ") +
    " kg";
  card.appendChild(cargoLine);

  var statusLine = document.createElement("span");
  var progress = getMapTripProgress(trip, now);
  statusLine.textContent =
    trip.status === "delivered"
      ? "Yetkazildi · +" + formatMoney(trip.deliveryPay)
      : formatMapArrival(trip.arrivesAt - now);
  card.appendChild(statusLine);

  if (trip.status === "active") {
    var progressTrack = document.createElement("div");
    progressTrack.className = "map-route-progress";
    var progressFill = document.createElement("span");
    progressFill.style.width = progress * 100 + "%";
    progressTrack.appendChild(progressFill);
    card.appendChild(progressTrack);
  }

  return card;
}

function renderMapRoutes(company, now) {
  var routeContainer = document.getElementById("activeRoutes");

  if (!routeContainer) {
    return;
  }

  routeContainer.replaceChildren();
  var trips = (company.routes || [])
    .filter(function (trip) {
      return trip.status === "active" || trip.status === "delivered";
    })
    .sort(function (left, right) {
      return right.startedAt - left.startedAt;
    })
    .slice(0, 8);

  if (!trips.length) {
    var empty = document.createElement("p");
    empty.className = "map-empty";
    empty.textContent = "Hozircha reys yo‘q.";
    routeContainer.appendChild(empty);
    return;
  }

  trips.forEach(function (trip) {
    routeContainer.appendChild(createMapTripCard(trip, now));
  });
}

function initializeWorldMap() {
  var mapElement = document.getElementById("map");

  if (!mapElement || worldMap) {
    return;
  }

  if (typeof L === "undefined") {
    mapElement.textContent =
      "Xarita yuklanmadi. Internet ulanishini tekshirib, sahifani yangilang.";
    return;
  }

  worldMap = L.map(mapElement).setView([41.1, 64.5], 6);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 18,
  }).addTo(worldMap);

  getAllMapCities().forEach(function (city) {
    var marker = L.circleMarker([city.lat, city.lng], {
      radius: 6,
      color: "#fff",
      weight: 2,
      fillColor: "#2b87d3",
      fillOpacity: 1,
    }).addTo(worldMap);

    marker.bindTooltip(city.name, {
      permanent: true,
      direction: "top",
      offset: [0, -6],
    });

    mapCityMarkers.push(marker);
  });
}

function getMapTruckPosition(trip, now) {
  var origin = getMapCity(trip.originId);
  var destination = getMapCity(trip.destinationId);
  var progress = getMapTripProgress(trip, now);

  return [
    origin.lat + (destination.lat - origin.lat) * progress,
    origin.lng + (destination.lng - origin.lng) * progress,
  ];
}

function renderMapVisuals(company, now) {
  if (!worldMap) {
    return;
  }

  var activeTrips = (company.routes || []).filter(function (trip) {
    return trip.status === "active";
  });
  var activeIds = {};

  activeTrips.forEach(function (trip, index) {
    activeIds[trip.id] = true;
    var origin = getMapCity(trip.originId);
    var destination = getMapCity(trip.destinationId);
    var position = getMapTruckPosition(trip, now);

    if (!mapTripLayers[trip.id]) {
      mapTripLayers[trip.id] = L.polyline(
        [
          [origin.lat, origin.lng],
          [destination.lat, destination.lng],
        ],
        {
          color: ["#63c68d", "#e7b44a", "#69a9ed", "#d787e8"][index % 4],
          weight: 4,
          opacity: 0.8,
          dashArray: "8 8",
        },
      ).addTo(worldMap);
    }

    if (!mapTruckMarkers[trip.id]) {
      var truckMarker = L.marker(position, {
        icon: L.divIcon({
          className: "truck-map-marker",
          html: "<img src='images/truck-icon.png' alt='Truck' />",
          iconSize: [32, 32],
          iconAnchor: [16, 16],
        }),
        title: trip.truckName,
      }).addTo(worldMap);

      truckMarker.bindTooltip(trip.truckName, { direction: "top" });
      mapTruckMarkers[trip.id] = truckMarker;
    } else {
      mapTruckMarkers[trip.id].setLatLng(position);
    }
  });

  Object.keys(mapTripLayers).forEach(function (tripId) {
    if (activeIds[tripId]) {
      return;
    }

    worldMap.removeLayer(mapTripLayers[tripId]);
    worldMap.removeLayer(mapTruckMarkers[tripId]);
    delete mapTripLayers[tripId];
    delete mapTruckMarkers[tripId];
  });
}

function syncMapBalance(company) {
  var balanceElement = document.getElementById("mapBalance");

  if (balanceElement) {
    balanceElement.textContent = formatMoney(company.balance);
  }
}

function refreshWorldMap(company, now) {
  if (!company.routes) {
    company.routes = [];
  }

  var deliveredTrips = [];
  company.routes.forEach(function (trip) {
    if (trip.status !== "active" || now < trip.arrivesAt) {
      return;
    }

    trip.status = "delivered";
    trip.deliveredAt = now;
    company.balance =
      Number(company.balance || 0) + Number(trip.deliveryPay || 0);

    if (trip.contractId) {
      var contractIndex = (company.contracts || []).findIndex(function (
        contract,
      ) {
        return contract.id === trip.contractId;
      });

      if (contractIndex !== -1) {
        var contract = company.contracts[contractIndex];
        var contractReward = Number(contract.reward) || 0;

        company.balance =
          Number(company.balance || 0) -
          Number(trip.deliveryPay || 0) +
          contractReward;
        company.income =
          (Number(company.income) || 0) + contractReward;
        company.contracts.splice(contractIndex, 1);

        if (!Array.isArray(company.completedContracts)) {
          company.completedContracts = [];
        }

        company.completedContracts.push({
          id: contract.id,
          completedAt: now,
          reward: contractReward,
          dispatchedBy: trip.dispatchedBy,
        });
        company.completedContracts =
          company.completedContracts.slice(-50);
      }
    }

    var truck = (company.fleet || []).find(function (item) {
      return item.id === trip.truckId;
    });

    if (truck) {
      truck.currentCity = getMapCity(trip.destinationId).id;
      truck.status = "Available";
    }

    deliveredTrips.push(trip);
  });

  if (deliveredTrips.length) {
    saveGame(company);

    if (typeof updateOffice === "function") {
      updateOffice(company);
    }

    if (document.getElementById("fleetBalance")) {
      document.getElementById("fleetBalance").textContent = formatMoney(
        company.balance,
      );
    }

    if (document.getElementById("employeesBalance")) {
      document.getElementById("employeesBalance").textContent = formatMoney(
        company.balance,
      );
    }

    if (
      document.getElementById("worldMapScreen").classList.contains("active")
    ) {
      setMapNotice(
        deliveredTrips.length === 1
          ? deliveredTrips[0].truckName +
              " manzilga yetdi. Yetkazib berish puli balansga qo‘shildi."
          : deliveredTrips.length +
              " ta reys manzilga yetdi. To‘lovlar balansga qo‘shildi.",
        "success",
      );
      renderMapTripForm(company);
    }
  }

  if (!document.getElementById("worldMapScreen").classList.contains("active")) {
    return;
  }

  renderMapRoutes(company, now);
  renderMapVisuals(company, now);
  syncMapBalance(company);
}

function startMapTrip() {
  var company = loadGame();
  var truckSelect = document.getElementById("mapTruck");
  var destinationSelect = document.getElementById("mapDestination");
  var cargoTypeSelect = document.getElementById("mapCargoType");
  var cargoInput = document.getElementById("mapCargoWeight");

  if (!company) {
    setMapNotice("Saqlangan kompaniya topilmadi.", "error");
    return;
  }

  var truck = (company.fleet || []).find(function (item) {
    return item.id === truckSelect.value;
  });
  var cargoKg = Number(cargoInput.value);
  var cargoType = getMapCargoType(cargoTypeSelect.value);

  if (!truck) {
    setMapNotice("Avval Fleet bo‘limidan truck xarid qiling.", "error");
    return;
  }

  var pendingContractId = window.pendingContractDispatchId;

  if (pendingContractId) {
    var pendingContract = (company.contracts || []).find(function (item) {
      return item.id === pendingContractId;
    });

    if (!pendingContract) {
      window.pendingContractDispatchId = null;
      setMapNotice("Contract not found or already expired.", "error");
      return;
    }

    if (dispatchContractTrip(company, pendingContract, truck, "manual")) {
      window.pendingContractDispatchId = null;
    }
    return;
  }

  if (getActiveTripForTruck(company, truck.id)) {
    setMapNotice("Bu truck hozir boshqa reysda.", "error");
    return;
  }

  if (!cargoType) {
    setMapNotice("Yuk turini tanlang.", "error");
    return;
  }

  if (
    !destinationSelect.value ||
    destinationSelect.value === getTruckCurrentCity(truck)
  ) {
    setMapNotice("Boshqa manzil shahrini tanlang.", "error");
    return;
  }

  if (
    !Number.isFinite(cargoKg) ||
    cargoKg < 1 ||
    cargoKg > MAP_CONFIG.maximumCargoKg
  ) {
    setMapNotice(
      "Yuk og‘irligi 1–30 000 kg oralig‘ida bo‘lishi kerak.",
      "error",
    );
    return;
  }

  var estimate = estimateMapTrip(
    truck,
    destinationSelect.value,
    cargoKg,
    cargoType.id,
  );
  var balance = Number(company.balance) || 0;

  if (balance < estimate.fuelCost) {
    setMapNotice(
      "Yoqilg‘i uchun balans yetarli emas. Kerak: " +
        formatMoney(estimate.fuelCost) +
        ".",
      "error",
    );
    return;
  }

  var now = Date.now();
  var trip = {
    id: now.toString(36) + Math.random().toString(36).slice(2, 8),
    truckId: truck.id,
    truckName: truck.name,
    cargoTypeId: estimate.cargoType.id,
    cargoName: estimate.cargoType.name,
    originId: estimate.origin.id,
    destinationId: estimate.destination.id,
    cargoKg: cargoKg,
    distanceKm: estimate.distanceKm,
    fuelLiters: estimate.fuelLiters,
    fuelCost: estimate.fuelCost,
    deliveryPay: estimate.deliveryPay,
    durationHours: estimate.durationHours,
    startedAt: now,
    arrivesAt: now + estimate.durationHours * MAP_CONFIG.gameHourMilliseconds,
    status: "active",
  };

  company.balance = balance - estimate.fuelCost;
  company.routes = (company.routes || [])
    .filter(function (route) {
      return route.status === "active" || route.status === "delivered";
    })
    .slice(-19);
  company.routes.push(trip);
  truck.currentCity = estimate.origin.id;
  truck.status = "On route";

  saveGame(company);
  syncMapBalance(company);
  renderMapTripForm(company);
  renderMapRoutes(company, now);
  renderMapVisuals(company, now);
  setMapNotice(
    truck.name + " reysga chiqdi. Yoqilg‘i xarajati balansdan yechildi.",
    "success",
  );
}

function dispatchContractTrip(company, contract, truck, dispatchedBy) {
  if (!company || !contract || !truck || contract.dispatchedAt) {
    return false;
  }

  if (
    Number(contract.expiresAt) &&
    Number(contract.expiresAt) <= Date.now()
  ) {
    return false;
  }

  if (getActiveTripForTruck(company, truck.id)) {
    return false;
  }

  var cargoType = getMapCargoType(contract.cargoTypeId);

  if (!cargoType) {
    return false;
  }

  truck.currentCity = contract.originId;
  var estimate = estimateMapTrip(
    truck,
    contract.destinationId,
    Number(contract.cargoKg),
    cargoType.id,
  );
  var balance = Number(company.balance) || 0;

  if (balance < estimate.fuelCost) {
    setMapNotice(
      "Yoqilg‘i uchun balans yetarli emas. Kerak: " +
        formatMoney(estimate.fuelCost) +
        ".",
      "error",
    );
    return false;
  }

  var now = Date.now();
  var trip = {
    id: now.toString(36) + Math.random().toString(36).slice(2, 8),
    truckId: truck.id,
    truckName: truck.name,
    cargoTypeId: cargoType.id,
    cargoName: cargoType.name,
    originId: estimate.origin.id,
    destinationId: estimate.destination.id,
    cargoKg: Number(contract.cargoKg),
    distanceKm: estimate.distanceKm,
    fuelLiters: estimate.fuelLiters,
    fuelCost: estimate.fuelCost,
    deliveryPay: Number(contract.reward),
    durationHours: estimate.durationHours,
    startedAt: now,
    arrivesAt: now + estimate.durationHours * MAP_CONFIG.gameHourMilliseconds,
    status: "active",
    contractId: contract.id,
    dispatchedBy: dispatchedBy,
  };

  company.balance = balance - estimate.fuelCost;
  company.routes = (company.routes || [])
    .filter(function (route) {
      return route.status === "active" || route.status === "delivered";
    })
    .slice(-19);
  company.routes.push(trip);
  truck.status = "On route";
  contract.dispatchedAt = now;
  contract.dispatchedBy = dispatchedBy;
  contract.tripId = trip.id;

  saveGame(company);
  syncMapBalance(company);
  renderMapTripForm(company);
  renderMapRoutes(company, now);
  renderMapVisuals(company, now);
  setMapNotice(
    truck.name +
      " contract yukini yetkazmoqda. " +
      (dispatchedBy === "manager"
        ? "Manager tomonidan yuborildi."
        : "Qo‘l bilan yuborildi."),
    "success",
  );

  return true;
}

function openWorldMap(company) {
  if (!company) {
    return;
  }

  var screenIds = [
    "mainMenu",
    "companyCreation",
    "ceoOffice",
    "fleetScreen",
    "employeesScreen",
    "financeScreen",
    "contractsScreen",
    "settingsScreen",
  ];

  screenIds.forEach(function (id) {
    var screen = document.getElementById(id);

    if (screen) {
      screen.classList.remove("active");
      screen.style.display = "none";
    }
  });

  var mapScreen = document.getElementById("worldMapScreen");

  if (!mapScreen) {
    console.error("worldMapScreen NOT FOUND");
    return;
  }

  mapScreen.classList.add("active");
  initializeWorldMap();

  var currentCompany = loadGame() || company;
  refreshWorldMap(currentCompany, Date.now());
  renderMapTripForm(currentCompany);
  prepareContractDispatch(currentCompany);
  syncMapBalance(currentCompany);
  setMapNotice("", "");

  if (worldMap) {
    setTimeout(function () {
      worldMap.invalidateSize();
    }, 100);
  }
}

function prepareContractDispatch(company) {
  var contractId = window.pendingContractDispatchId;

  if (!contractId) {
    return;
  }

  var contract = (company.contracts || []).find(function (item) {
    return item.id === contractId && !item.dispatchedAt;
  });

  if (!contract) {
    window.pendingContractDispatchId = null;
    return;
  }

  var truckSelect = document.getElementById("mapTruck");
  var destinationSelect = document.getElementById("mapDestination");
  var cargoTypeSelect = document.getElementById("mapCargoType");
  var cargoInput = document.getElementById("mapCargoWeight");
  var dispatchButton = document.getElementById("dispatchTruck");
  var truck = (company.fleet || []).find(function (item) {
    return (
      item.status !== "On route" &&
      getTruckCurrentCity(item) === contract.originId
    );
  });

  if (!truck) {
    truck = (company.fleet || []).find(function (item) {
      return item.status !== "On route";
    });
  }

  if (!truck) {
    window.pendingContractDispatchId = null;
    setMapNotice("Contract requires an available truck.", "error");
    return;
  }

  truckSelect.value = truck.id;
  renderMapTripForm(company);
  destinationSelect.value = contract.destinationId;
  cargoTypeSelect.value = contract.cargoTypeId;
  cargoInput.value = contract.cargoKg;

  if (dispatchButton) {
    dispatchButton.textContent = "Dispatch Contract";
  }
}

function setupWorldMap() {
  var mapButton = document.getElementById("worldMapButton");
  var backButton = document.getElementById("backWorldMap");
  var truckSelect = document.getElementById("mapTruck");
  var destinationSelect = document.getElementById("mapDestination");
  var cargoTypeSelect = document.getElementById("mapCargoType");
  var cargoInput = document.getElementById("mapCargoWeight");
  var dispatchButton = document.getElementById("dispatchTruck");

  if (mapButton) {
    mapButton.addEventListener("click", function () {
      var company = loadGame();

      if (!company) {
        alert("No saved game found.");
        return;
      }

      openWorldMap(company);
    });
  }

  if (backButton) {
    backButton.addEventListener("click", function () {
      var mapScreen = document.getElementById("worldMapScreen");
      var office = document.getElementById("ceoOffice");
      var company = loadGame();

      mapScreen.classList.remove("active");

      if (office) {
        office.classList.add("active");
        office.style.display = "flex";
      }

      if (company && typeof updateOffice === "function") {
        updateOffice(company);
      }
    });
  }

  if (truckSelect) {
    truckSelect.addEventListener("change", function () {
      var company = loadGame();

      if (company) {
        renderMapDestinations(company);
        renderMapEstimate(company);
      }
    });
  }

  [destinationSelect, cargoInput].forEach(function (element) {
    if (!element) {
      return;
    }

    element.addEventListener("input", updateEstimateFromSavedGame);
    element.addEventListener("change", updateEstimateFromSavedGame);
  });

  if (cargoTypeSelect) {
    cargoTypeSelect.addEventListener("change", function () {
      var cargoType = getMapCargoType(cargoTypeSelect.value);

      if (cargoType) {
        cargoInput.value = String(cargoType.defaultKg);
      }

      updateEstimateFromSavedGame();
    });
  }

  if (dispatchButton) {
    dispatchButton.addEventListener("click", startMapTrip);
  }

  if (!window.mapRouteTimer) {
    window.mapRouteTimer = window.setInterval(function () {
      var company = loadGame();

      if (
        company &&
        (company.routes || []).some(function (trip) {
          return trip.status === "active";
        })
      ) {
        refreshWorldMap(company, Date.now());
      }
    }, MAP_CONFIG.refreshMilliseconds);
  }
}

function updateEstimateFromSavedGame() {
  var company = loadGame();

  if (company) {
    renderMapEstimate(company);
  }
}

document.addEventListener("DOMContentLoaded", setupWorldMap);
