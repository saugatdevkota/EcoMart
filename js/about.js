// External JavaScript for feedback form validation + dynamic status
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("feedbackForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
      alert("Please fill in all fields before submitting the form.");
      return;
    }

    // DYNAMIC CONTENT: Fill status message
    const status = document.getElementById("feedbackStatus");
    if (status) {
      status.textContent = "Thank you for your feedback, " + name + "!";
    }

    alert("Thank you for your feedback! We appreciate your response.");
    form.reset();
  });
});
