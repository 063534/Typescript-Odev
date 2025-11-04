/*
Soru 3: Sınıf ve Erişim Belirleyiciler (Kullanıcı Versiyonu)

*/
class Logger {
    constructor() {
        this.logHistory = [];
    }
    log(message) {
        // 1. Konsola yaz
        console.log(message);
        // 2. Geçmişe ekle
        this.logHistory.push(message);
    }
    getHistory() {
        return this.logHistory;
    }
}
const logger = new Logger();
logger.log("İlk log.");
logger.log("İkinci log.");
console.log(logger.getHistory());
// BEKLENEN EKRAN ÇIKTISI:
// İlk log.
// İkinci log.
// [ 'İlk log.', 'İkinci log.' ]
