
const TUNNEL_URL = "https://passing-technical-mostly-group.trycloudflare.com";

const frame = document.getElementById("webFrame");
const loading = document.getElementById("loading");
const status = document.getElementById("status");

function loadWebsite() {
  try {
    const url = new URL(TUNNEL_URL);

    if (
      url.protocol !== "https:" ||
      url.hostname !== "your-tunnel.trycloudflare.com" &&
      !url.hostname.endsWith(".trycloudflare.com")
    ) {
      throw new Error("Please enter a valid HTTPS Quick Tunnel URL.");
    }

    status.textContent = "Loading...";
    loading.classList.remove("hidden");

    frame.src = url.href;

    frame.addEventListener("load", () => {
      loading.classList.add("hidden");
      status.textContent = "Page loaded";
    }, { once: true });

  } catch (error) {
    status.textContent = "Invalid URL";
    loading.classList.remove("hidden");
    loading.innerHTML = "<p>Please check your Cloudflare Tunnel URL.</p>";
    console.error(error);
  }
}

loadWebsite();
