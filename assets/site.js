(function () {
  var APK_URL = "https://github.com/pol-lopez/pol-lopez.github.io/releases/latest/download/aescot.apk";
  var INVITE_PATH = /^\/join\/([0-9A-Za-z]{22})\/?$/;

  var STRINGS = {
    en: {
      "download": "Download the app",
      "home.title": "Split shared expenses with friends",
      "home.lead": "aescot is an open-source Android app to split shared expenses among friends.",
      "home.obtainium.title": "Get updates with Obtainium",
      "home.obtainium.body": "Add this repository in Obtainium to install new releases automatically:",
      "home.license": "License and notices",
      "invite.title": "You're invited to a group on aescot",
      "invite.codeLabel": "Invite code",
      "invite.copy": "Copy",
      "invite.copied": "Copied",
      "invite.open": "Open in aescot",
      "invite.stepsTitle": "How to join",
      "invite.step1": "Download and install the app. Allow installs from your browser when Android asks.",
      "invite.step2": "Come back and tap Open in aescot, or open the app and paste the code.",
      "notfound.title": "Page not found",
      "notfound.body": "This address does not lead anywhere on this site.",
      "notfound.home": "Go to the start page"
    },
    es: {
      "download": "Descargar la app",
      "home.title": "Divide los gastos compartidos con tus amigos",
      "home.lead": "aescot es una app de Android de código abierto para dividir gastos compartidos entre amigos.",
      "home.obtainium.title": "Recibe actualizaciones con Obtainium",
      "home.obtainium.body": "Añade este repositorio en Obtainium para instalar las nuevas versiones automáticamente:",
      "home.license": "Licencia y avisos",
      "invite.title": "Te han invitado a un grupo en aescot",
      "invite.codeLabel": "Código de invitación",
      "invite.copy": "Copiar",
      "invite.copied": "Copiado",
      "invite.open": "Abrir en aescot",
      "invite.stepsTitle": "Cómo unirte",
      "invite.step1": "Descarga e instala la app. Permite las instalaciones desde tu navegador cuando Android lo pida.",
      "invite.step2": "Vuelve aquí y pulsa Abrir en aescot, o abre la app y pega el código.",
      "notfound.title": "Página no encontrada",
      "notfound.body": "Esta dirección no lleva a ningún sitio de esta web.",
      "notfound.home": "Ir a la página de inicio"
    },
    ca: {
      "download": "Baixa l'app",
      "home.title": "Divideix les despeses compartides amb els amics",
      "home.lead": "aescot és una app d'Android de codi obert per dividir despeses compartides entre amics.",
      "home.obtainium.title": "Rep actualitzacions amb Obtainium",
      "home.obtainium.body": "Afegeix aquest repositori a Obtainium per instal·lar les noves versions automàticament:",
      "home.license": "Llicència i avisos",
      "invite.title": "T'han convidat a un grup a aescot",
      "invite.codeLabel": "Codi d'invitació",
      "invite.copy": "Copia",
      "invite.copied": "Copiat",
      "invite.open": "Obre a aescot",
      "invite.stepsTitle": "Com unir-te",
      "invite.step1": "Baixa i instal·la l'app. Permet les instal·lacions des del navegador quan Android ho demani.",
      "invite.step2": "Torna aquí i toca Obre a aescot, o obre l'app i enganxa el codi.",
      "notfound.title": "Pàgina no trobada",
      "notfound.body": "Aquesta adreça no porta enlloc d'aquest web.",
      "notfound.home": "Ves a la pàgina d'inici"
    }
  };

  function pickLanguage() {
    var preferred = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; i < preferred.length; i++) {
      var base = String(preferred[i] || "").toLowerCase().split("-")[0];
      if (STRINGS[base]) return base;
    }
    return "en";
  }

  var lang = pickLanguage();
  var t = function (key) { return STRINGS[lang][key]; };
  document.documentElement.lang = lang;

  var match = INVITE_PATH.exec(location.pathname);
  var invite = document.getElementById("invite");
  var notFound = document.getElementById("notfound");
  var titleKey = notFound ? "notfound.title" : null;

  if (invite && match) {
    var code = match[1];
    var fallback = encodeURIComponent(APK_URL);
    invite.hidden = false;
    notFound.hidden = true;
    titleKey = "invite.title";
    document.getElementById("code").textContent = code;
    document.getElementById("open").href =
      "intent://join/" + code + "#Intent;scheme=aescot;S.browser_fallback_url=" + fallback + ";end";
    wireCopy(code);
  }

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  if (titleKey) document.title = t(titleKey);

  function wireCopy(code) {
    var button = document.getElementById("copy");
    var status = document.getElementById("copy-status");
    button.addEventListener("click", function () {
      copyText(code).then(function () {
        button.textContent = t("invite.copied");
        status.textContent = t("invite.copied");
        setTimeout(function () { button.textContent = t("invite.copy"); }, 2000);
      });
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch (e) { /* the code stays selectable on screen */ }
    document.body.removeChild(area);
    return Promise.resolve();
  }
})();
