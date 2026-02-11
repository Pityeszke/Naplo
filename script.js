let jegyek = JSON.parse(localStorage.getItem("jegyek")) || [];

const lista = document.getElementById("lista");
const atlagElem = document.getElementById("atlag");

document.getElementById("hozzaad").addEventListener("click", () => {
  const tantargy = document.getElementById("tantargy").value;
  const jegy = Number(document.getElementById("jegy").value);
  const datum = document.getElementById("datum").value;

  if (!jegy || !datum) return;

  const ujJegy = { tantargy, jegy, datum };
  jegyek.push(ujJegy);

  mentes();
  megjelenit();
});

function megjelenit() {
  lista.innerHTML = "";

  jegyek.forEach((j, index) => {
    const li = document.createElement("li");
    li.textContent = `${j.tantargy} - ${j.jegy} (${j.datum})`;

    const torlesBtn = document.createElement("button");
    torlesBtn.textContent = "Törlés";
    torlesBtn.onclick = () => {
      jegyek = jegyek.filter((_, i) => i !== index);
      mentes();
      megjelenit();
    };

    li.appendChild(torlesBtn);
    lista.appendChild(li);
  });

  atlagSzamitas();
}

function atlagSzamitas() {
  if (jegyek.length === 0) {
    atlagElem.textContent = "0";
    return;
  }

  const osszeg = jegyek.reduce((sum, j) => sum + j.jegy, 0);
  atlagElem.textContent = (osszeg / jegyek.length).toFixed(2);
}

function mentes() {
  localStorage.setItem("jegyek", JSON.stringify(jegyek));
}

// első betöltéskor
megjelenit();
