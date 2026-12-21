// Sends the "Write to us" form to Formspree without leaving the page.
// The form's action must contain a real Formspree form ID (https://formspree.io/f/xxxxxxx).
(function () {
  var form = document.querySelector("form.feedback");
  if (!form) return;
  var status = form.querySelector(".form-status");
  var button = form.querySelector("button");
  if (form.action.indexOf("YOUR_FORM_ID") !== -1) {
    button.disabled = true;
    status.textContent = form.dataset.off;
    return;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    button.disabled = true;
    fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        status.textContent = form.dataset.ok;
      })
      .catch(function () { status.textContent = form.dataset.err; })
      .then(function () { button.disabled = false; });
  });
})();
