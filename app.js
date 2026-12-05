(() => {
  const searchInput = document.getElementById("doc-search");
  const searchResults = document.getElementById("search-results");
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const sidebar = document.getElementById("sidebar");
  const navLinks = [...document.querySelectorAll(".nav-link, .nav-sublink")];

  // Copy the source of an individual example without adding UI markup to it.
  document.querySelectorAll(".copy-button").forEach((button) => {
    button.addEventListener("click", async () => {
      const code = button.closest(".code-card")?.querySelector("pre code");
      if (!code) return;

      const originalLabel = button.textContent;
      const value = code.innerText;
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const field = document.createElement("textarea");
        field.value = value;
        field.setAttribute("readonly", "");
        field.style.position = "absolute";
        field.style.left = "-9999px";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        field.remove();
      }

      button.textContent = "Copied";
      button.classList.add("copied");
      window.setTimeout(() => {
        button.textContent = originalLabel;
        button.classList.remove("copied");
      }, 1400);
    });
  });

  // Search across documentation sections and return direct anchor links.
  const searchableSections = [
    ...document.querySelectorAll(".hero-section[data-search], .doc-section[data-search]")
  ];

  function closeSearch() {
    searchResults.hidden = true;
    searchResults.replaceChildren();
  }

  function runSearch(query) {
    searchResults.replaceChildren();
    if (!query) {
      closeSearch();
      return;
    }

    const normalized = query.toLowerCase();
    const matches = searchableSections.filter((section) => {
      const searchableText = [
        section.dataset.search || "",
        section.innerText || ""
      ].join(" ").toLowerCase();
      return searchableText.includes(normalized);
    }).slice(0, 9);

    if (matches.length === 0) {
      const empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = "No matching sections";
      searchResults.appendChild(empty);
    } else {
      matches.forEach((section) => {
        const heading = section.querySelector("h1, h2");
        const link = document.createElement("a");
        link.className = "search-result";
        link.href = "#" + section.id;
        link.textContent = heading?.textContent?.trim() || "Documentation";
        link.addEventListener("click", closeSearch);
        searchResults.appendChild(link);
      });
    }

    searchResults.hidden = false;
  }

  searchInput?.addEventListener("input", (event) => {
    runSearch(event.target.value.trim());
  });

  searchInput?.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      searchInput.value = "";
      closeSearch();
      searchInput.blur();
    }
    if (event.key === "Enter") {
      const firstResult = searchResults.querySelector("a");
      if (firstResult) {
        firstResult.click();
        searchInput.blur();
      }
    }
  });

  // "/" focuses search unless the user is already typing in a field.
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTyping = target instanceof HTMLElement &&
      (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
    if (event.key === "/" && !isTyping && searchInput) {
      event.preventDefault();
      searchInput.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".sidebar-search")) closeSearch();
  });

  // Mobile navigation drawer.
  function setMenuOpen(open) {
    sidebar?.classList.toggle("open", open);
    mobileMenuButton?.setAttribute("aria-expanded", String(open));
    mobileMenuButton?.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }

  mobileMenuButton?.addEventListener("click", () => {
    setMenuOpen(!sidebar.classList.contains("open"));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  // Keep the sidebar's active item aligned with the section being read.
  const observedSections = [
    ...document.querySelectorAll(".hero-section[id], .doc-section[id], .directive-detail[id]")
  ];

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;

      const activeId = visible[0].target.id;
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === "#" + activeId;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, {
      rootMargin: "-15% 0px -72% 0px",
      threshold: 0
    });

    observedSections.forEach((section) => observer.observe(section));
  }
})();