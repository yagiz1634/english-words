let aktifMod = 'normal'; // 'normal' veya 'wrong'
let siradakiKelime = null;
let secenekler = [];
let seciliSeviyeler = new Set(['A1', 'A2', 'B1', 'B2']);

let yalnisKelimeler = JSON.parse(localStorage.getItem('yalnisKelimeler')) || [];
let dogruKelimeler = JSON.parse(localStorage.getItem('dogruKelimeler')) || [];
let dogruSayisi = parseInt(localStorage.getItem('dogruSayisi')) || 0;

window.onload = () => {
    guncelleSayaclar();
    yeniSoruUret();
};

// Ekrandaki sayaçları günceller
function guncelleSayaclar() {
    const wrongCountEl = document.getElementById('wrong-count');
    const correctCountEl = document.getElementById('correct-count');

    if (wrongCountEl) wrongCountEl.innerText = yalnisKelimeler.length;
    if (correctCountEl) {
        const gosterilecekDogru = Math.max(dogruSayisi, dogruKelimeler.length);
        correctCountEl.innerText = gosterilecekDogru;
    }
}

// Seviye çiplerine tıklandığında çoklu seçim yapar
function toggleLevel(level, btnElement) {
    if (seciliSeviyeler.has(level)) {
        if (seciliSeviyeler.size === 1) {
            return;
        }
        seciliSeviyeler.delete(level);
        btnElement.classList.remove('active');
    } else {
        seciliSeviyeler.add(level);
        btnElement.classList.add('active');
    }
    yeniSoruUret();
}

// Modlar arası (Normal / Yanlış Yapılanlar) geçişi sağlar
function setMode(mod) {
    if (mod === 'wrong' && yalnisKelimeler.length === 0) {
        alert("Henüz yanlış yaptığın veya bilmediğin bir kelime yok!");
        return;
    }
    aktifMod = mod;
    document.getElementById('btn-normal').classList.toggle('active', mod === 'normal');
    document.getElementById('btn-wrong').classList.toggle('active', mod === 'wrong');
    yeniSoruUret();
}

// Aktif mod ve seçili seviyelere göre kelime havuzunu filtreler
function getFiltreliHavuz() {
    let temelHavuz = aktifMod === 'normal' ? kelimeHavuzu : yalnisKelimeler;

    let filtreli = temelHavuz.filter(k => {
        const seviye = (k.level || "A1").toUpperCase();
        return seciliSeviyeler.has(seviye);
    });

    return filtreli.length > 0 ? filtreli : temelHavuz;
}

// Her kelime için İngilizce örnek cümle ve Türkçe çevirisi üretir
function ornekCumleOlustur(kelime) {
    const enWord = kelime.en;
    const ilkAnlam = kelime.tr.split(',')[0].trim();

    const ingilizceCumle = `We often use "${enWord}" in daily conversation.`;
    const turkceCumle = `Günlük konuşmada "${ilkAnlam}" ifadesini sıkça kullanırız.`;

    const highlightedEn = ingilizceCumle.replace(
        `"${enWord}"`,
        `<span class="word-highlight-en">"${enWord}"</span>`
    );

    const highlightedTr = turkceCumle.replace(
        `"${ilkAnlam}"`,
        `<span class="word-highlight-tr">"${ilkAnlam}"</span>`
    );

    return { highlightedEn, highlightedTr };
}

// Yeni soru üretir ve ekrana basar
function yeniSoruUret() {
    const statusText = document.getElementById('status-text');
    const nextBtn = document.getElementById('next-btn');
    const deleteBtn = document.getElementById('delete-btn');
    const exampleEnEl = document.getElementById('example-en');
    const exampleTrEl = document.getElementById('example-tr');

    if (statusText) statusText.innerText = "";
    if (nextBtn) nextBtn.style.display = "none";
    if (deleteBtn) deleteBtn.style.display = "none";
    if (exampleTrEl) exampleTrEl.classList.add('hidden');

    let havuz = getFiltreliHavuz();

    if (havuz.length === 0 && aktifMod === 'wrong') {
        alert("Harika! Yanlış listendeki tüm kelimeleri tamamladın!");
        setMode('normal');
        return;
    }

    const rastgeleIndex = Math.floor(Math.random() * havuz.length);
    siradakiKelime = havuz[rastgeleIndex];

    const wordDisplay = document.getElementById('word-display');
    const levelBadge = document.getElementById('level-badge');
    if (wordDisplay) wordDisplay.innerText = siradakiKelime.en;
    if (levelBadge) levelBadge.innerText = siradakiKelime.level || "A1";

    const { highlightedEn, highlightedTr } = ornekCumleOlustur(siradakiKelime);
    if (exampleEnEl) exampleEnEl.innerHTML = highlightedEn;
    if (exampleTrEl) exampleTrEl.innerHTML = highlightedTr;

    // Çeldirici 3 yanlış şıkkı mümkünse seçili seviyelerden seç
    let ayniSeviyeHavuz = kelimeHavuzu.filter(k =>
        k.en !== siradakiKelime.en && seciliSeviyeler.has((k.level || "A1").toUpperCase())
    );
    let digerKelimeler = ayniSeviyeHavuz.length >= 3
        ? ayniSeviyeHavuz
        : kelimeHavuzu.filter(k => k.en !== siradakiKelime.en);

    digerKelimeler = karistir(digerKelimeler).slice(0, 3);
    secenekler = karistir([siradakiKelime, ...digerKelimeler]);

    const container = document.getElementById('options-container');
    if (container) {
        container.innerHTML = "";

        // 4 Normal Seçenek
        secenekler.forEach(kelime => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = kelime.tr;
            btn.onclick = () => cevabiKontrolEt(btn, kelime, false);
            container.appendChild(btn);
        });

        // 5. Seçenek: Bilmiyorum
        const idkBtn = document.createElement('button');
        idkBtn.className = 'option-btn idk-btn';
        idkBtn.innerText = "🤷 Bilmiyorum";
        idkBtn.onclick = () => cevabiKontrolEt(idkBtn, null, true);
        container.appendChild(idkBtn);
    }
}

// Seçilen şıkkı veya "Bilmiyorum" durumunu kontrol eder
function cevabiKontrolEt(secilenBtn, secilenKelime, bilmiyorumMu) {
    const tumButonlar = document.querySelectorAll('.option-btn');
    tumButonlar.forEach(btn => btn.disabled = true);

    const statusText = document.getElementById('status-text');
    const nextBtn = document.getElementById('next-btn');
    const deleteBtn = document.getElementById('delete-btn');
    const exampleTrEl = document.getElementById('example-tr');

    // Doğru veya yanlış fark etmeksizin örnek cümlenin Türkçesini aç
    if (exampleTrEl) exampleTrEl.classList.remove('hidden');

    if (!bilmiyorumMu && secilenKelime.en === siradakiKelime.en) {
        secilenBtn.classList.add('correct');
        if (statusText) {
            statusText.innerText = "🎉 Doğru!";
            statusText.style.color = "var(--success)";
        }

        dogruSayisi++;
        localStorage.setItem('dogruSayisi', dogruSayisi);

        if (!dogruKelimeler.some(k => k.en === siradakiKelime.en)) {
            dogruKelimeler.unshift(siradakiKelime);
            localStorage.setItem('dogruKelimeler', JSON.stringify(dogruKelimeler));
        }

        guncelleSayaclar();
    } else {
        secilenBtn.classList.add('wrong');
        if (statusText) {
            statusText.innerText = bilmiyorumMu
                ? "💡 Doğrusu: " + siradakiKelime.tr
                : "❌ Yanlış! Doğrusu: " + siradakiKelime.tr;
            statusText.style.color = bilmiyorumMu ? "#94a3b8" : "var(--danger)";
        }

        tumButonlar.forEach(btn => {
            if (btn.innerText === siradakiKelime.tr) {
                btn.classList.add('correct');
            }
        });

        if (!yalnisKelimeler.some(k => k.en === siradakiKelime.en)) {
            yalnisKelimeler.push(siradakiKelime);
            localStorage.setItem('yalnisKelimeler', JSON.stringify(yalnisKelimeler));
            guncelleSayaclar();
        }
    }

    if (nextBtn) nextBtn.style.display = "inline-block";

    if (aktifMod === 'wrong' && deleteBtn) {
        deleteBtn.style.display = "inline-block";
    }
}

// --- Doğru Kelimeler Modal Fonksiyonları ---
function openCorrectModal() {
    document.getElementById('correct-search').value = "";
    renderCorrectList();
    document.getElementById('correct-modal').classList.remove('hidden');
}

function closeCorrectModal() {
    document.getElementById('correct-modal').classList.add('hidden');
}

function closeCorrectModalOnOutside(event) {
    if (event.target.id === 'correct-modal') {
        closeCorrectModal();
    }
}

function renderCorrectList() {
    const listContainer = document.getElementById('correct-words-list');
    const totalEl = document.getElementById('modal-correct-total');
    const arama = document.getElementById('correct-search').value.toLowerCase().trim();

    if (totalEl) totalEl.innerText = dogruKelimeler.length;
    listContainer.innerHTML = "";

    const filtreliListe = dogruKelimeler.filter(k =>
        k.en.toLowerCase().includes(arama) || k.tr.toLowerCase().includes(arama)
    );

    if (filtreliListe.length === 0) {
        listContainer.innerHTML = `<div class="empty-list-msg">Henüz listelenecek doğru kelime yok.</div>`;
        return;
    }

    filtreliListe.forEach(kelime => {
        const row = document.createElement('div');
        row.className = 'correct-word-row';
        row.innerHTML = `
            <div class="cw-info">
                <span class="cw-en">${kelime.en}</span>
                <span class="cw-tr">${kelime.tr}</span>
            </div>
            <div class="cw-meta">
                <span class="cw-level">${kelime.level || 'A1'}</span>
                <button class="cw-remove-btn" title="Listeden çıkar" onclick="dogruListesindenSil('${kelime.en.replace(/'/g, "\\'")}')">🗑️</button>
            </div>
        `;
        listContainer.appendChild(row);
    });
}

function dogruListesindenSil(enKelime) {
    dogruKelimeler = dogruKelimeler.filter(k => k.en !== enKelime);
    localStorage.setItem('dogruKelimeler', JSON.stringify(dogruKelimeler));
    guncelleSayaclar();
    renderCorrectList();
}

function kelimeyiEzberledim() {
    yalnisKelimeler = yalnisKelimeler.filter(k => k.en !== siradakiKelime.en);
    localStorage.setItem('yalnisKelimeler', JSON.stringify(yalnisKelimeler));
    guncelleSayaclar();
    yeniSoruUret();
}

function nextQuestion() {
    yeniSoruUret();
}

function karistir(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}
