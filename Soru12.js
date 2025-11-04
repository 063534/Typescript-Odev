"use strict";
/*
Soru 12: infer ile Fonksiyon Dönüş Tipi
[cite_start]TypeScript'in ReturnType<T> tipini GetReturnType<T> olarak kendiniz yazın. [cite: 35]
*/
Object.defineProperty(exports, "__esModule", { value: true });
// ---- KOD BLOKU (DOKUNMAYIN) ----
// Bu kisma dokunmayin.
const fn1 = () => "hello";
const fn2 = (a) => a * 2;
// GetReturnType<() => string> -> string olmalı
let ret1 = "world";
// GetReturnType<(a: number) => number> -> number olmalı
let ret2 = 100;
// @ts-expect-error - Bu satırın HATA vermesi beklenir
// ret1 'string' tipinde olmalı, 'number' ataması hata verir.
let error1 = 123;
console.log("Soru 12 Başarılı!", ret1, ret2);
