/* Soru 4: keyof ile Jenerik Fonksiyon (Kullanıcı Versiyonu) */
function getProperty(obj, key) {
    return obj[key];
}
const user = { name: "Ali", age: 30 };
console.log(getProperty(user, "name"));
console.log(getProperty(user, "age"));
// BEKLENEN EKRAN ÇIKTISI:
// Ali
// 30
