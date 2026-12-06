(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".tabs button"));
  var input = document.getElementById("q");
  var status = document.getElementById("status");
  var empty = document.getElementById("empty");
  var reset = document.getElementById("reset");
  var total = cards.length;
  var cat = "all";
  var valid = { all: true, K: true, P: true, B: true, D: true, I: true, Z: true, S: true };

  function fold(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/ą/g, "a")
      .replace(/ć/g, "c")
      .replace(/ę/g, "e")
      .replace(/ł/g, "l")
      .replace(/ń/g, "n")
      .replace(/ó/g, "o")
      .replace(/ś/g, "s")
      .replace(/ź/g, "z")
      .replace(/ż/g, "z");
  }

  cards.forEach(function (card) {
    var name = card.querySelector("h2").textContent;
    var desc = card.querySelector(".desc").textContent;
    var label = card.getAttribute("data-label") || "";
    card.setAttribute("data-q", fold(name + " " + desc + " " + label));
  });

  function readUrl() {
    var params = new URLSearchParams(window.location.search);
    var requested = params.get("k") || "all";
    cat = valid[requested] ? requested : "all";
    input.value = params.get("q") || "";
  }

  function writeUrl() {
    var params = new URLSearchParams();
    if (cat !== "all") params.set("k", cat);
    var query = input.value.trim();
    if (query) params.set("q", query);
    var next = params.toString();
    var url = next ? "?" + next : window.location.pathname;
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", url);
    }
  }

  function apply() {
    var needle = fold(input.value.trim());
    var shown = 0;
    cards.forEach(function (card) {
      var okCat = cat === "all" || card.getAttribute("data-cat") === cat;
      var okQuery = !needle || card.getAttribute("data-q").indexOf(needle) !== -1;
      var visible = okCat && okQuery;
      card.hidden = !visible;
      if (visible) shown += 1;
    });
    status.textContent = "Pokazano " + shown + " z " + total + " projektów.";
    empty.hidden = shown !== 0;
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-cat") === cat ? "true" : "false");
    });
    writeUrl();
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      cat = button.getAttribute("data-cat");
      apply();
    });
  });

  input.addEventListener("input", apply);

  reset.addEventListener("click", function () {
    cat = "all";
    input.value = "";
    apply();
    input.focus();
  });

  readUrl();
  apply();
})();
