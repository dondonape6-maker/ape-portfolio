document.documentElement.classList.add("js-enabled");

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    }
  });
}

const hobbyDescriptions = {
  gaming: {
    description: "Gaming helps me unwind, connect with people, and keep my strategy and teamwork sharp.",
    caption: "GAME ON, WORRIES OFF",
    counter: "01",
  },
  cooking: {
    description: "I love preparing food, exploring new recipes, and finding fresh ways to make something delicious.",
    caption: "A LITTLE MORE FLAVOR",
    counter: "02",
  },
};

const hobbyButtons = document.querySelectorAll("[data-hobby]");
const hobbyArt = document.querySelector(".hobby-art");
const hobbyDescription = document.querySelector("[data-hobby-description]");
const hobbyCaption = document.querySelector("[data-hobby-caption]");
const hobbyCounter = document.querySelector("[data-hobby-counter]");

hobbyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const hobby = button.dataset.hobby;
    const content = hobbyDescriptions[hobby];
    if (!content || !hobbyArt) return;

    hobbyButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    hobbyArt.dataset.scene = hobby;
    hobbyArt.setAttribute("aria-label", `Illustration of ${hobby}`);
    hobbyDescription.textContent = content.description;
    hobbyCaption.textContent = content.caption;
    hobbyCounter.textContent = content.counter;
  });
});

const projectDialog = document.querySelector(".project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCopy = document.querySelector(".dialog-copy");

document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    dialogTitle.textContent = button.dataset.projectTitle;
    dialogCopy.textContent = button.dataset.projectCopy;
    projectDialog.showModal();
  });
});

document.querySelector(".dialog-close")?.addEventListener("click", () => {
  projectDialog.close();
});

document.querySelector(".dialog-done")?.addEventListener("click", () => {
  projectDialog.close();
});

projectDialog?.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});

const revealTargets = document.querySelectorAll(
  ".section-kicker, .about-heading, .about-copy, .profile-fact, .hobbies-copy, .hobby-art, .section-heading-row, .project-card, .toolkit-heading, .toolkit-group, .contact-copy, .contact-form-wrap",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealTargets.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

const sectionLinks = [...document.querySelectorAll(".primary-nav a")];
const navSections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const currentHash = `#${entry.target.id}`;
        sectionLinks.forEach((link) => {
          if (link.getAttribute("href") === currentHash) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-30% 0px -60% 0px" },
  );
  navSections.forEach((section) => navObserver.observe(section));
}
