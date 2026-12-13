// Marks a deal as ended once its end date has passed in India, without needing a new publish.
(function () {
  var today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  document.querySelectorAll("[data-ends]").forEach(function (el) {
    if (el.getAttribute("data-ends") < today) el.setAttribute("data-ended", "");
  });
})();
