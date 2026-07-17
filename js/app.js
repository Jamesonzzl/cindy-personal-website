(function () {
  "use strict";

  var content = window.CINDY_CONTENT;
  var projects = window.CINDY_PROJECTS;

  if (!content || !projects) {
    return;
  }

  var languageSelect = document.getElementById("language-select");
  var themeToggle = document.getElementById("theme-toggle");
  var themeIcon = document.getElementById("theme-icon");
  var themeLabel = document.getElementById("theme-label");
  var projectGrid = document.getElementById("project-grid");
  var resumeDownload = document.getElementById("resume-download");
  var resumeStatus = document.getElementById("resume-status");
  var profileImage = document.getElementById("profile-image");

  function savedValue(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (error) {
      return fallback;
    }
  }

  function saveValue(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      // The preference still works for this page visit if storage is unavailable.
    }
  }

  function valueAtPath(object, path) {
    return path.split(".").reduce(function (current, key) {
      return current && current[key];
    }, object);
  }

  function translatedField(field, language, fallback) {
    if (field && typeof field === "object") {
      return field[language] || field.en || fallback;
    }
    return field || fallback;
  }

  function addLocalImageFallback(image, fallbackSource) {
    var triedFallback = image.getAttribute("src") === fallbackSource;

    function handleError() {
      if (!triedFallback) {
        triedFallback = true;
        image.src = fallbackSource;
        return;
      }

      // If the bundled placeholder is also unavailable, hide the image so the
      // browser never leaves a broken-image icon in the reserved frame.
      image.hidden = true;
    }

    image.addEventListener("error", handleError);

    // A small local image may fail before this end-of-page script runs.
    if (image.complete && image.naturalWidth === 0) {
      handleError();
    }
  }

  function createDetail(term, description) {
    var row = document.createElement("div");
    var dt = document.createElement("dt");
    var dd = document.createElement("dd");
    dt.textContent = term;
    dd.textContent = description;
    row.append(dt, dd);
    return row;
  }

  function renderProjects(language) {
    var labels = content[language].projects;
    projectGrid.replaceChildren();

    projects.forEach(function (project, index) {
      var title = translatedField(project.title, language, labels.pending);
      var article = document.createElement("article");
      article.className = "project-card";

      var image = document.createElement("img");
      image.src = project.image || "assets/images/project-placeholder.svg";
      image.width = 800;
      image.height = 500;
      image.alt = labels.placeholderAlt.replace("{title}", title);
      addLocalImageFallback(image, "assets/images/project-placeholder.svg");

      var body = document.createElement("div");
      body.className = "project-body";

      var number = document.createElement("p");
      number.className = "project-number";
      number.textContent = labels.projectNumber + " " + String(index + 1).padStart(2, "0");

      var heading = document.createElement("h3");
      heading.textContent = title;

      var description = document.createElement("p");
      description.className = "pending-copy";
      description.textContent = translatedField(project.description, language, labels.pendingDescription);

      var details = document.createElement("dl");
      details.className = "project-details";
      details.append(
        createDetail(labels.role, translatedField(project.role, language, labels.pending)),
        createDetail(labels.contribution, translatedField(project.contribution, language, labels.pending)),
        createDetail(labels.date, translatedField(project.date, language, labels.pending)),
        createDetail(labels.tools, translatedField(project.tools, language, labels.pending)),
        createDetail(labels.challenge, translatedField(project.challenge, language, labels.pending)),
        createDetail(labels.lesson, translatedField(project.lesson, language, labels.pending))
      );

      body.append(number, heading, description, details);

      if (project.link && /^https?:\/\//i.test(project.link)) {
        var link = document.createElement("a");
        link.className = "project-link";
        link.href = project.link;
        link.textContent = labels.viewProject;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        body.append(link);
      }

      article.append(image, body);
      projectGrid.append(article);
    });
  }

  function updateResume(language) {
    var labels = content[language].resume;
    resumeDownload.href = content.resume.file;
    resumeDownload.setAttribute("aria-disabled", String(!content.resume.available));
    resumeStatus.textContent = content.resume.available ? "" : labels.comingSoon;
  }

  function applyLanguage(language) {
    var safeLanguage = content[language] ? language : "en";
    var copy = content[safeLanguage];

    document.documentElement.lang = safeLanguage;
    document.title = copy.page.title;
    document.querySelector('meta[name="description"]').content = copy.page.description;
    languageSelect.value = safeLanguage;
    languageSelect.setAttribute("aria-label", copy.controls.languageLabel);

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      var translated = valueAtPath(copy, element.dataset.i18n);
      if (translated) {
        element.textContent = translated;
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
      var translated = valueAtPath(copy, element.dataset.i18nAlt);
      if (translated) {
        element.alt = translated;
      }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
      var translated = valueAtPath(copy, element.dataset.i18nAriaLabel);
      if (translated) {
        element.setAttribute("aria-label", translated);
      }
    });

    renderProjects(safeLanguage);
    updateResume(safeLanguage);
    applyTheme(document.documentElement.dataset.theme || "light", safeLanguage);
    saveValue("cindy-language", safeLanguage);
  }

  function applyTheme(theme, language) {
    var safeTheme = theme === "dark" ? "dark" : "light";
    var copy = content[language] || content.en;
    var isDark = safeTheme === "dark";

    document.documentElement.dataset.theme = safeTheme;
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? copy.controls.useLight : copy.controls.useDark);
    themeIcon.textContent = isDark ? "☀" : "☾";
    themeLabel.textContent = isDark ? copy.controls.themeLight : copy.controls.themeDark;
    saveValue("cindy-theme", safeTheme);
  }

  languageSelect.addEventListener("change", function () {
    applyLanguage(languageSelect.value);
  });

  themeToggle.addEventListener("click", function () {
    var nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme, document.documentElement.lang);
  });

  resumeDownload.addEventListener("click", function (event) {
    if (!content.resume.available) {
      event.preventDefault();
      resumeStatus.textContent = content[document.documentElement.lang].resume.unavailable;
    }
  });

  addLocalImageFallback(profileImage, profileImage.dataset.fallbackSrc);

  var initialLanguage = savedValue("cindy-language", "en");
  applyLanguage(initialLanguage);
}());
