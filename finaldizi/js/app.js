
let filmler = JSON.parse(localStorage.getItem("filmler")) || [];
let index = -1;

function kaydet() {
    let ad = document.getElementById("ad").value;
    let tur = document.getElementById("tur").value;
    let tarih = document.getElementById("tarih").value;

    if (!ad || !tarih) return alert("Boş bırakmayın!");

    let film = { ad, tur, tarih, izlendi: false };

    if (index === -1) filmler.push(film);
    else filmler[index] = { ...filmler[index], ad, tur, tarih };

    index = -1;
    ekleBtn.innerText = "Ekle";
    document.getElementById("ad").value = "";
    document.getElementById("tarih").value = "";
    guncelle();
}

function listele() {
    liste.innerHTML = filmler.map((f, i) => `
        <li class="${f.izlendi ? 'izlendi' : ''}">
            <div>
                <strong>${f.ad}</strong><br>
                <small>${f.tur} - ${f.tarih}</small>
            </div>
            <div class="butonlar">
                <button class="btn-izle" onclick="izle(${i})">✓</button>
                <button class="btn-duzenle" onclick="duzenle(${i})">Düzenle</button>
                <button class="btn-sil" onclick="sil(${i})">Sil</button>
            </div>
        </li>
    `).join("");
}

function izle(i) {
    filmler[i].izlendi = !filmler[i].izlendi;
    guncelle();
}

function duzenle(i) {
    index = i;
    ad.value = filmler[i].ad;
    tur.value = filmler[i].tur;
    tarih.value = filmler[i].tarih;
    ekleBtn.innerText = "Güncelle";
}

function sil(i) {
    filmler.splice(i, 1);
    guncelle();
}

function guncelle() {
    localStorage.setItem("filmler", JSON.stringify(filmler));
    listele();
}

listele();
