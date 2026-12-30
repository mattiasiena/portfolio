/* Popup: un pulsante con data-dialog="id" apre la finestra con quell'id.
   Si chiude con "Chiudi", con Esc o toccando fuori. */
(() => {
  document.querySelectorAll("[data-dialog]").forEach((button) => {
    const popup = document.getElementById(button.dataset.dialog);
    button.addEventListener("click", () => popup.showModal());
    popup.addEventListener("click", (event) => { if (event.target === popup) popup.close(); });
  });
})();
