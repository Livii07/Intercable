// Dimensionen: Pop-up mit Pfeilen
const sendung = document.getElementById("sendung");

if (sendung) {
  const programm = document.getElementById("programm");
  const bilder = programm.querySelectorAll(".carousel-item");

  // Kurzes Bildrauschen beim Wechsel
  const rauschen = programm.querySelector(".rauschen");
  programm.addEventListener("slide.bs.carousel", () => {
    rauschen.classList.add("an");
    setTimeout(() => rauschen.classList.remove("an"), 280);
  });

  // Beim Öffnen die Dimension zeigen, die angeklickt wurde, oder eine zufällige
  sendung.addEventListener("show.bs.modal", (ereignis) => {
    const wahl = ereignis.relatedTarget.dataset.platz;
    const platz = wahl === "zufall" ? Math.floor(Math.random() * bilder.length) : Number(wahl);
    bilder.forEach((bild, nummer) => bild.classList.toggle("active", nummer === platz));
  });

  // Auch die Pfeiltasten der Tastatur schalten um
  sendung.addEventListener("keydown", (ereignis) => {
    const karussell = bootstrap.Carousel.getOrCreateInstance(programm);
    if (ereignis.key === "ArrowLeft") karussell.prev();
    if (ereignis.key === "ArrowRight") karussell.next();
  });
}

// AGB: Beide Knöpfe stimmen zu, etwas anderes ist nicht vorgesehen
const zustimmung = document.getElementById("zustimmung");

if (zustimmung) {
  let klicks = 0;
  document.querySelectorAll(".zustimmen").forEach((knopf) => {
    knopf.addEventListener("click", () => {
      klicks = klicks + 1;
      zustimmung.textContent = klicks === 1
        ? "Danke. Das war nicht nötig, du hattest schon zugestimmt."
        : "Danke. Du hast jetzt " + klicks + " Mal zugestimmt. Doppelt hält ewig.";
    });
  });
}
