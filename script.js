
const form = document.getElementById("proxyForm");
const input = document.getElementById("urlInput");
const message = document.getElementById("message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let value = input.value.trim();

  if (!value) return;

  if (!/^https?:\/\//i.test(value)) {
    value = "https://" + value;
  }

  let url;

  try {
    url = new URL(value);
  } catch {
    message.textContent = "Please enter a valid website address.";
    return;
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    message.textContent = "Only HTTP and HTTPS addresses are supported.";
    return;
  }

  message.textContent =
    "The interface is ready. A private backend is needed to load websites through MyProxy.";
});
