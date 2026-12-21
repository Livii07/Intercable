// Fernseher auf der Startseite. Das Umschalten selbst übernimmt das Bootstrap-Karussell.
const fernseher = document.getElementById("fernseher");

if (fernseher) {
  const rauschen = fernseher.querySelector(".rauschen");
  const meldung = document.getElementById("meldung");
  const antworten = [
    "Ausschalten ist nicht vorgesehen.",
    "Dein Wunsch wurde notiert. Und abgelehnt.",
    "Intercable bleibt an. Zu deinem Besten."
  ];
  let versuch = 0;

  // Beim Umschalten kurz Bildrauschen zeigen
  fernseher.addEventListener("slide.bs.carousel", () => {
    meldung.textContent = "";
    rauschen.classList.add("an");
    setTimeout(() => rauschen.classList.remove("an"), 280);
  });

  // Der Aus-Knopf schaltet nichts aus, er widerspricht nur
  document.getElementById("aus").addEventListener("click", () => {
    meldung.textContent = antworten[versuch % antworten.length];
    versuch = versuch + 1;
  });
}
