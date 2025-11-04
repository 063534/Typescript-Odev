"use strict";
/* Soru 18 */
Object.defineProperty(exports, "__esModule", { value: true });
// ---- KOD BLOKU (DOKUNMAYIN) ----
const fn1 = (a, b, c) => { };
const fn2 = (a) => { };
// LastParameter<typeof fn1> -> boolean olmalı
let p1 = true;
// LastParameter<typeof fn2> -> Date olmalı
let p2 = new Date();
// @ts-expect-error - 'fn1'in son parametresi 'boolean', 'string' değil
let errorP = "string";
console.log("Soru 18 Başarılı!", p1);
