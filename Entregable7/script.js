(function () {
  const now = new Date();

  const fechaAuto = document.getElementById("fechaAuto");
  if (fechaAuto) {
    fechaAuto.textContent = now.toLocaleDateString("es-MX", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  const anioAuto = document.getElementById("anioAuto");
  if (anioAuto) {
    anioAuto.textContent = String(now.getFullYear());
  }
})();