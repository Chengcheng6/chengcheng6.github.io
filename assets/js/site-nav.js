const siteNav = document.querySelector(".site-nav");

if (siteNav) {
  // The desktop and mobile menus both use this list.
  const pages = [
    ["Home", "index.html"],
    ["Research", "research.html"],
    ["Publications", "publications.html"],
    ["Conferences", "conferences.html"],
    ["Honors and Awards", "honors.html"],
    ["CV", "CV.pdf"],
  ];
  const currentPage = location.pathname.split("/").pop() || "index.html";
  const links = document.createElement("ul");

  for (const [label, path] of pages) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = path;
    link.textContent = label;
    if (currentPage === path) link.setAttribute("aria-current", "page");
    item.append(link);
    links.append(item);
  }

  siteNav.append(links);
}
