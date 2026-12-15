"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const modeSwitch = document.getElementById("modeSwitch");
  if (modeSwitch) {
    modeSwitch.addEventListener("change", () => {
      document.body.classList.toggle("dark-mode", modeSwitch.checked);
    });
  }

  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const arrivalField = document.querySelector('[name="arrival"]');
  const departureField = document.querySelector('[name="departure"]');
  if (arrivalField && departureField) {
    const now = new Date();
    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0")
    ].join("-");

    arrivalField.min = today;
    departureField.min = arrivalField.value || today;
    arrivalField.addEventListener("change", () => {
      departureField.min = arrivalField.value || today;
      if (departureField.value && departureField.value < departureField.min) {
        departureField.value = "";
      }
    });
  }

  const roomField = document.querySelector('[name="room"]');
  if (roomField) {
    const requestedRoom = new URLSearchParams(window.location.search).get("room");
    if (requestedRoom === "deluxe" || requestedRoom === "suite") {
      roomField.value = requestedRoom;
    }
  }

  document.querySelectorAll("form[data-mailto-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const labels = {
        name: "Name",
        email: "Email",
        room: "Room preference",
        arrival: "Arrival",
        departure: "Departure",
        guests: "Guests",
        subject: "Subject",
        message: "Message"
      };
      const details = [...formData.entries()]
        .map(([key, value]) => `${labels[key] || key}: ${value}`)
        .join("\n");
      const formKind = form.dataset.formKind;
      const subject = formKind === "booking"
        ? "Feliz-Navidad booking request"
        : "Feliz-Navidad website enquiry";
      const status = form.querySelector("[data-form-status]");
      status.textContent = "Your email app should open with this message. Review it there and press Send to submit your request.";
      window.location.href = `mailto:info@feliznavidad.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`;
    });
  });
});
