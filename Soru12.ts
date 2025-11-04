/*
Soru 12: infer ile Fonksiyon Dönüş Tipi
[cite_start]TypeScript'in ReturnType<T> tipini GetReturnType<T> olarak kendiniz yazın. [cite: 35]
*/

// --- Çözüm ---

// Okunuşu:
// "Eğer T tipi, '(...args: any[]) => infer R' 
//  (herhangi bir argüman alan ve dönüş tipi R olan bir fonksiyon) 
//  tipine atanabiliyorsa (extends),
//  o zaman R tipini (çıkardığımız dönüş tipini) kullan.
//  Değilse (:), T tipinin kendisini kullan."
type GetReturnType<T> = T extends (...args: any[]) => infer R ? R : T;


// ---- KOD BLOKU (DOKUNMAYIN) ----
// Bu kisma dokunmayin.
const fn1 = () => "hello";
const fn2 = (a: number) => a * 2;

// GetReturnType<() => string> -> string olmalı
let ret1: GetReturnType<typeof fn1> = "world";

// GetReturnType<(a: number) => number> -> number olmalı
let ret2: GetReturnType<typeof fn2> = 100;

// @ts-expect-error - Bu satırın HATA vermesi beklenir
// ret1 'string' tipinde olmalı, 'number' ataması hata verir.
let error1: GetReturnType<typeof fn1> = 123;

console.log("Soru 12 Başarılı!", ret1, ret2);
// (Ekran çıktısı bağlantısı: https://pastecode.io/s/4wmuiupj)

// 'Duplicate identifier' hatasını önlemek için
// bu dosyayı da bir modül yapıyoruz.
export {};
