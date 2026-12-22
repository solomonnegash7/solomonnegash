const byId = id => document.getElementById(id);
const p = portfolio;
document.title = p.name + " | " + p.role;
for (const key of ["name", "role", "bio", "invite"]) byId(key).textContent = p[key];
byId("brand").textContent = p.name;
byId("copyright").textContent = "© " + new Date().getFullYear() + " " + p.name;

function element(tag, text, parent) {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}
const icons = {
  github: '<path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.7-1.3-3.7-1.3-.5-1.27-1.23-1.61-1.23-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.19 3.2.91.1-.71.38-1.19.7-1.46-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.03 1.13a10.6 10.6 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.61 1.51.23 2.63.12 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.58 5.16-5.03 5.43.4.34.75 1.01.75 2.04v3.02c0 .3.2.64.76.53A11 11 0 0 0 12 1"/>',
  linkedin: '<rect x="2" y="2" width="20" height="20" rx="2"/><path fill="white" d="M5 9h3v10H5zm5 0h2.9v1.4C14.5 8 19.5 8 19.5 13v6h-3v-5.2c0-3.1-3.5-2.8-3.5 0V19h-3z"/><circle cx="6.5" cy="6" r="1.66" fill="white"/>'
};
function external(a, url) {
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
}
const modal = document.querySelector("dialog");
function show(title, detail, sql, repo) {
  byId("title").textContent = title;
  byId("detail").textContent = detail;
  const pre = modal.querySelector("pre");
  pre.hidden = !sql;
  pre.textContent = sql || "";
  byId("source").hidden = !repo;
  if (repo) external(byId("source"), repo);
  modal.showModal();
  modal.scrollTop = 0;
}
document.querySelectorAll("[data-link]").forEach(a => {
  const key = a.dataset.link;
  if (a.hasAttribute("aria-label")) a.innerHTML = '<svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24" fill="currentColor">' + icons[key] + '</svg>';
  if (key === "email") {
    if (p.email) a.href = "mailto:" + p.email;
    else a.hidden = true;
  } else if (p[key]) external(a, p[key]);
  else {
    const label = key === "resume" ? "Resume" : "LinkedIn";
    a.href = "#contact";
    a.addEventListener("click", event => {
      event.preventDefault();
      show(label, "This link hasn’t been added yet. You can find my work on GitHub.", null, p.github);
    });
  }
});

for (const item of p.projects) {
  const card = element("article", "", byId("cards"));
  const art = element("img", "", card);
  art.src = item.art + ".svg";
  art.alt = "Illustrative chart, not measured results";
  const body = element("div", "", card);
  element("h3", item.title, body);
  element("p", item.description, body);
  const tags = element("div", "", body);
  tags.className = "tags";
  item.tags.forEach(tag => element("span", tag, tags));
  const links = element("div", "", body);
  links.className = "links";
  if (item.detail || item.sql) {
    const button = element("button", item.sql ? "View SQL" : "Details", links);
    button.onclick = () => show(item.title, item.detail || item.description, item.sql, item.repo);
  }
  const repo = element("a", "GitHub ↗", links);
  repo.setAttribute("aria-label", item.title + " on GitHub");
  external(repo, item.repo);
}
for (const [title, skills] of p.skills) {
  const group = element("div", "", byId("tools"));
  element("h3", title, group);
  element("p", skills, group);
}
for (const job of p.experience) {
  const row = element("div", "", byId("jobs"));
  element("small", job.dates, row);
  const content = element("div", "", row);
  element("h3", job.role + " · " + job.organization, content);
  element("p", job.description, content);
}
