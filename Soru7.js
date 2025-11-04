"use strict";
/* Soru 7: Partial ile Güncelleme Fonksiyonu */
Object.defineProperty(exports, "__esModule", { value: true });
const users = [
    { id: 1, name: "Ali", email: "ali@mail.com" },
    { id: 2, name: "Ayşe", email: "ayse@mail.com" },
];
function updateUser(id, updates) {
    const user = users.find((u) => u.id === id);
    if (!user) {
        return undefined;
    }
    const updatedUser = Object.assign(Object.assign({}, user), updates);
    return updatedUser;
}
console.log("Eski: ", users[0]);
const updatedUser = updateUser(1, { email: "ali.yeni@mail.com" });
console.log("Yeni: ", updatedUser);
