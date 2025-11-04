"use strict";
/* Soru 16 */
Object.defineProperty(exports, "__esModule", { value: true });
// ---- KOD BLOKU (DOKUNMAYIN) ----
function logID(id) { console.log(id); }
let userID = "user-123";
let postID = "post-456";
// String'e atanabilir (çünkü temelde string'dir)
logID(userID);
logID(postID);
// @ts-expect-error - Hata vermesi beklenir
// Farklı marka (brand) tipleri birbirine atanamaz (User != Post).
userID = postID;
console.log("Soru 16 Başarılı!");
