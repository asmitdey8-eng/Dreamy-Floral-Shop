const form = document.querySelector("#bookingForm");
const note = document.querySelector("#formNote");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const details = [
    "Hello Dreamy Floral Shop, I would like to book an event decoration.",
    `Name: ${data.get("name") || ""}`,
    `Phone: ${data.get("phone") || ""}`,
    `Event Type: ${data.get("event") || ""}`,
    `Event Date: ${data.get("date") || "Not decided"}`,
    `Message: ${data.get("message") || "Please contact me with decoration options."}`,
  ].join("\n");

  note.textContent = "Opening WhatsApp with your booking request...";
  window.open(`https://wa.me/919233416014?text=${encodeURIComponent(details)}`, "_blank", "noopener");
});
