document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-message");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = form.elements.namedItem("name").value.trim();
    const email = form.elements.namedItem("email").value.trim();
    const message = form.elements.namedItem("message").value.trim();
    const subject = "Portfolio inquiry from " + name;
    const body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
    window.location.href = "mailto:gmonjarrez0820@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    document.getElementById("contact-status").textContent = "Finish sending in your email app. If it didn’t open, use the Email me link.";
  });
});
