"use strict";
/* Soru 19 */
Object.defineProperty(exports, "__esModule", { value: true });
// Flatten<number[]> -> number olmalı
let el1 = 123;
// Flatten<string> -> string olmalı (Dizi değilse tipin kendisi döner)
let el2 = "hello";
// @ts-expect-error - Hata vermesi beklenir
// 'NumArray'in elemanı 'number', 'string' değil
let errorEl = "string";
console.log("Soru 19 Başarılı!", el1, el2);
