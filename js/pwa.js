var installPrompt = null;
var installButton = document.getElementById("installAppBtn");

window.addEventListener("beforeinstallprompt", function (event) {
  event.preventDefault();
  installPrompt = event;

  if (installButton) {
    installButton.hidden = false;
  }
});

if (installButton) {
  installButton.addEventListener("click", async function () {
    if (!installPrompt) {
      return;
    }

    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installButton.hidden = true;
  });
}

window.addEventListener("appinstalled", function () {
  installPrompt = null;

  if (installButton) {
    installButton.hidden = true;
  }

  if (typeof showToast === "function") {
    showToast("App installed successfully.", "success");
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./sw.js").catch(function (error) {
      console.error("Service worker registration failed.", error);
    });
  });
}
