const formElem = document.getElementById("contact-form");

formElem.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!formElem.reportValidity()) return;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  fetch("https://671f7361e7a5792f052e4dbe.mockapi.io/api/v1/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
    },
    body: JSON.stringify({ name, email, message }),
  })
    .then((response) => response.json())
    .then((data) => {
      alert("Дані відправлено");
      formElem.reset();
    })
    .catch((error) => {
      alert("Помилка при відправці!");
      console.error(error);
    });
});

export function getTicket() {
  return fetch(
    "https://671f7361e7a5792f052e4dbe.mockapi.io/api/v1/events"
  ).then((response) => response.json());
}

const buyTicketBtn = document.querySelectorAll(".btn");

Array.from(buyTicketBtn).forEach((btn) => {
  btn.addEventListener("click", () => {
    getTicket().then((data) => {
      console.log("Tickets:", data);
    });
  });
});
