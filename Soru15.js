"use strict";
/* Soru 15 */
Object.defineProperty(exports, "__esModule", { value: true });
const valid = {
    name: "Ali",
    age: 30
};
const invalid = {
    name: "Veli",
    age: 40,
    // @ts-expect-error - Hata veren satırın TAM ÜSTÜNE TAŞINDI
    active: true
};
console.log("Soru 15 Başarılı!", valid.name);
