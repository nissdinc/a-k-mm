const CORRECT_PASSWORD = "06.06.2025";
let noClickCount = 0; 

const messages = [
    "hayıra basacağını biliyordum seni gidi şakacı hadi hadii 😉",
    "kabul etmiyorum banane 😤",
    "bu beni çok sevdiğin anlamına geliyor dimii? 😊"
];

const loginPage = document.getElementById('login-page');
const contentPage = document.getElementById('content-page');
const questionText = document.getElementById('question');
const yesButton = document.getElementById('yes-button');
const noButton = document.getElementById('no-button');
const mainContent = document.getElementById('main-content');
const dayMessage = document.getElementById('day-message');

// --- ŞİFRE KONTROLÜ ---
function checkPassword() {
    const enteredPassword = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');

    if (enteredPassword === CORRECT_PASSWORD) {
        loginPage.style.display = 'none';
        contentPage.style.display = 'block';
    } else {
        errorMessage.textContent = "aşkım unutmuş olamazsın ayıp valla ben o günü hiç unutamıyorum 🥺";
    }
}

// --- BUTONU KAÇIRMA FONKSİYONU (KAYBOLMAYACAK ŞEKİLDE DÜZELTİLDİ) ---
function moveButton() {
    // Görünür alanın boyutları
    const innerWidth = window.innerWidth;
    const innerHeight = window.innerHeight;
    
    // Butonun kendi boyutları
    const btnWidth = noButton.offsetWidth || 100; // Varsayılan değer
    const btnHeight = noButton.offsetHeight || 50; // Varsayılan değer

    // Gidebileceği maksimum güvenli sınırlar (Butonun tamamının görünmesi için)
    // 20px de kenarlara pay bırakıyoruz.
    const maxSafeX = innerWidth - btnWidth - 20; 
    const maxSafeY = innerHeight - btnHeight - 20;

    // Rastgele konum hesapla. 
    // Konumlar 20px'ten (kenar boşluğundan) başlasın.
    const randomX = Math.max(20, Math.floor(Math.random() * maxSafeX));
    const randomY = Math.max(20, Math.floor(Math.random() * maxSafeY));

    // Butonu sabitleme moduna al ve yeni yerine gönder
    noButton.style.position = 'fixed'; 
    noButton.style.left = randomX + 'px';
    noButton.style.top = randomY + 'px';
    noButton.style.zIndex = "1000"; // En önde kalsın
}

// --- HAYIR BUTONU MANTIĞI ---
noButton.addEventListener('click', (e) => {
    // Mesajlar bitmediyse sırayla göster
    if (noClickCount < messages.length) {
        questionText.textContent = messages[noClickCount];
        noClickCount++;
    } 
    // Mesajlar bittiyse (4. tıklamadan itibaren) butonu hareket ettir
    else {
        moveButton();
    }
});

// --- EVET BUTONU MANTIĞI ---
yesButton.addEventListener('click', () => {
    dayMessage.innerHTML = "Biliyordum zaten beni çok sevdiğini! Bugün bizim 183. günümüz! 🎉";
    questionText.textContent = ""; 
    
    // Butonları gizle
    yesButton.style.display = 'none';
    noButton.style.display = 'none';

    // Ana içeriği göster
    mainContent.style.display = 'block';
});