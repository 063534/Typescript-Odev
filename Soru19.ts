/* Soru 19 */

// --- Çözüm ---
// Okunuşu:
// "Eğer T tipi, 'infer E[]' (eleman tipi E olan bir dizi) tipine atanabiliyorsa,
//  o zaman E tipini (eleman tipini) kullan.
//  Değilse (:), T tipinin kendisini kullan."
type Flatten<T> = T extends (infer E)[] ? E : T;


// ---- KOD BLOKU (DOKUNMAYIN) ----
type NumArray = number[];
type Str = string;

// Flatten<number[]> -> number olmalı
let el1: Flatten<NumArray> = 123;

// Flatten<string> -> string olmalı (Dizi değilse tipin kendisi döner)
let el2: Flatten<Str> = "hello";

// @ts-expect-error - Hata vermesi beklenir
// 'NumArray'in elemanı 'number', 'string' değil
let errorEl: Flatten<NumArray> = "string";

console.log("Soru 19 Başarılı!", el1, el2);
// (Ekran çıktısı bağlantısı: https://pastecode.io/s/00r20bmv)

export {};
