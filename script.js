const endpoint = "https://remembering-dominador-aguilos.nick-aguilos.chatgpt.site/api/rsvp";
const form = document.getElementById("rsvp-form");
const submit = document.getElementById("submit");
const error = document.getElementById("error");
const success = document.getElementById("success");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  const name = form.elements.name.value.trim();
  const message = form.elements.message.value.trim();
  error.hidden = true;
  if (name.length < 2) {
    error.textContent = "Please provide your full name.";
    error.hidden = false;
    return;
  }
  submit.disabled = true;
  submit.textContent = "Submitting…";
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      credentials: "omit",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({name, message})
    });
    const result = await response.json();
    if (!response.ok || result.ok !== true) throw new Error(result.error || "Please try again.");
    document.getElementById("thanks").textContent = "Thank you, " + name + ".";
    form.hidden = true;
    success.hidden = false;
  } catch (err) {
    error.textContent = err instanceof Error && err.message !== "Failed to fetch" ? err.message : "We couldn’t save your RSVP. Please try again.";
    error.hidden = false;
  } finally {
    submit.disabled = false;
    submit.textContent = "Confirm attendance";
  }
});
document.getElementById("reset").addEventListener("click", () => {
  form.reset();
  success.hidden = true;
  form.hidden = false;
  form.elements.name.focus();
});
