// Display the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Handle the contact form using JavaScript.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Please complete all the fields.";
    return;
  }

  // Replace this address with the email address where you want to receive messages.
  const recipientEmail = "2025bse120@std.must.ac.ug";
  const subject = encodeURIComponent("Website message from " + name);
  const body = encodeURIComponent(
    "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message
  );

  // Opens the visitor's email application with the message already prepared.
  window.location.href =
    "mailto:" + recipientEmail + "?subject=" + subject + "&body=" + body;

  formStatus.textContent = "Your email application is opening with your message.";
});
