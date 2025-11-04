/* Soru 6: Jenerik Sınıf Implementasyonu */
class MemoryCache {
    constructor() {
        this.data = new Map();
    }
    set(key, value) {
        this.data.set(key, value);
    }
    get(key) {
        return this.data.get(key);
    }
    clear() {
        this.data.clear();
    }
}
const cache = new MemoryCache();
cache.set("user:1_score", 100);
console.log(cache.get("user:1_score"));
cache.clear();
console.log(cache.get("user:1_score"));
// BEKLENEN EKRAN ÇIKTISI:
// 100
// undefined
