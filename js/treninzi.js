const lista = document.querySelector("#lista-treninga");
const brojac = document.querySelector("#brojac");

function prikaziTreninge(niz) {
    lista.innerHTML = "";
    if (brojac) brojac.textContent = niz.length;

    niz.forEach((t) => {
        lista.innerHTML += `
        <article class="kartica">
          <span class="oznaka">${t.kategorija}</span>
          <h3>${t.naziv}</h3>
          <ul class="detalji">
            <li>${t.dan}, ${t.vreme}</li>
            <li>Trener: ${t.trener}</li>
            <li>Trajanje: ${t.trajanje} min</li>
          </ul>
          <div class="kartica-dno">
            <span class="cena">${t.cena} RSD</span>
            <span class="mesta">Slobodnih mesta: ${t.mesta}</span>
          </div>
          <a href="rezervacija.html?id=${t.id}" class="dugme">Rezerviši</a>
        </article>
        `;
    });
}

prikaziTreninge(treninzi);