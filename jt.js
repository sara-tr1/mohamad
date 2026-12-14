const form = document.getElementById("clubForm");
const subject = document.getElementById("subject");
const choice = new URLSearchParams(location.search).get("subject");

if (choice === "Membership" || choice === "Tickets") {
  subject.value = choice;
}

form.onsubmit = function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  document.getElementById("result").textContent =
    "Thank you " + name + "! Demo request completed.";
  form.reset();
};