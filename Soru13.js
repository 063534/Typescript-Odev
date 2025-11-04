"use strict";
/* Soru 13 */
Object.defineProperty(exports, "__esModule", { value: true });
const userGetters = {
    getId: () => 1,
    getName: () => "Ali"
};
const errorGetter = {
    getId: () => 1,
    // @ts-expect-error - Hata veren satırın TAM ÜSTÜNE TAŞINDI
    getName: () => 123
};
console.log("Soru 13 Başarılı!", userGetters.getName());
