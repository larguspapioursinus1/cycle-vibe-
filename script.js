(function () {
  var button = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");

  if (button && nav) {
    button.addEventListener("click", function () {
      var expanded = nav.classList.toggle("open");
      button.setAttribute("aria-expanded", String(expanded));
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
        button.focus();
      }
    });
  }

  var today = String(new Date().getDay());
  document.querySelectorAll("[data-day]").forEach(function (item) {
    if (item.getAttribute("data-day").split(",").indexOf(today) !== -1) {
      item.classList.add("today");
      item.setAttribute("aria-current", "date");
    }
  });
})();
