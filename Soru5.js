"use strict";
/* Soru 5: Fonksiyon Aşırı Yüklemesi (Overloading) */
Object.defineProperty(exports, "__esModule", { value: true });
const users = [
    { id: 1, name: "Ali", email: "ali@mail.com" },
    { id: 2, name: "Ayşe", email: "ayse@mail.com" },
];
function search(param) {
    if (typeof param === "number") {
        return users.find(user => user.id === param);
    }
    else {
        return users.filter(user => user.name === param);
    }
}
console.log(search(1));
console.log(search("Ayşe"));
