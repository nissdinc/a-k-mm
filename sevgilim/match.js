// Eşleşme Verileri (Bu kısımlar sadece ID olarak kaldı, ekranda görünmeyecek)
const MATCH_DATA = {
    'Foto A': 'Foto D',
    'Foto B': 'Foto E',
    'Foto C': 'Foto F'
};

let selected = [];
let matchesFound = 0;
const totalMatches = Object.keys(MATCH_DATA).length;
const column1 = document.getElementById('column1');
const column2 = document.getElementById('column2');
const messageDisplay = document.getElementById('match-message');

// Kart Verisi - 'text' alanı artık kullanılmıyor ama ID için tutuyoruz
const cardData = [
    { id: 'Foto A', type: 1, image: 'match_a.jpg' },
    { id: 'Foto B', type: 1, image: 'match_b.jpg' },
    { id: 'Foto C', type: 1, image: 'match_c.jpg' },
    
    { id: 'Foto D', type: 2, image: 'match_d.jpg' },
    { id: 'Foto E', type: 2, image: 'match_e.jpg' },
    { id: 'Foto F', type: 2, image: 'match_f.jpg' }
];

// Kart Oluşturma Fonksiyonu
function createCard(data) {
    const card = document.createElement('div');
    card.className = 'match-card';
    card.dataset.id = data.id;
    card.dataset.type = data.type;
    
    // SADECE RESİM EKLENDİ, YAZI KALDIRILDI
    card.innerHTML = `<img src="${data.image}" style="width: 100%; height: auto; border-radius: 5px; display: block;">`;
    
    card.addEventListener('click', () => handleCardClick(card));
    return card;
}

// Kartları Karıştır ve Yerleştir
function initializeGame() {
    cardData.sort(() => Math.random() - 0.5);
    cardData.forEach(data => {
        const card = createCard(data);
        if (data.type === 1) {
            column1.appendChild(card);
        } else {
            column2.appendChild(card);
        }
    });
}

// Kart Tıklama İşlemi
function handleCardClick(card) {
    if (card.classList.contains('matched')) return;

    if (selected.length === 0) {
        card.classList.add('selected');
        selected.push(card);
        messageDisplay.textContent = 'İkinci fotoğrafı seç...';
    } else if (selected.length === 1) {
        card.classList.add('selected');
        selected.push(card);
        
        if (selected[0].dataset.type === selected[1].dataset.type) {
             messageDisplay.textContent = 'Farklı sütunlardan seçmelisin! Tekrar dene.';
             setTimeout(resetSelection, 1000);
             return;
        }
        checkMatch();
    }
}

// Eşleşmeyi Kontrol Etme
function checkMatch() {
    const [card1, card2] = selected;
    const id1 = card1.dataset.id;
    const id2 = card2.dataset.id;
    let isMatch = false;

    if (MATCH_DATA[id1] === id2 || MATCH_DATA[id2] === id1) {
        isMatch = true;
    }

    if (isMatch) {
        messageDisplay.textContent = 'Harika! Köfteler patateslerle buluştu! 🥰';
        card1.classList.add('matched');
        card2.classList.add('matched');
        card1.classList.remove('selected');
        card2.classList.remove('selected');
        matchesFound++;
        
        if (matchesFound === totalMatches) {
            messageDisplay.textContent = 'Tebrikler Ranch sosum! Tüm eşleştirmeler tamamlandı. Son sayfaya yönlendiriliyorsun...';
            setTimeout(() => {
                window.location.href = 'final.html'; 
            }, 3000);
        }
    } else {
        messageDisplay.textContent = 'Yanlış eşleştirme! Tekrar dene... 😔';
    }
    setTimeout(resetSelection, 1000);
}

// Seçimi Sıfırlama
function resetSelection() {
    selected.forEach(card => card.classList.remove('selected'));
    selected = [];
    if (matchesFound < totalMatches) {
        messageDisplay.textContent = ''; 
    }
}

document.addEventListener('DOMContentLoaded', initializeGame);