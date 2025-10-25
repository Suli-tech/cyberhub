const button = document.getElementById("theme-toggle")

button.addEventListener("click", () => {
  const html = document.documentElement
  const dark = html.getAttribute("data-theme") === "dark"
  html.setAttribute("data-theme", dark ? "light" : "dark")
  document.body.style.background = dark ? "#fafafa" : "#0b0b0c"
  document.body.style.color = dark ? "#111" : "#e6e6e6"
})