/* Soru 17 */

// --- Çözüm ---
type FilterUnion<T, U> = T extends U ? never : T;


// ---- KOD BLOKU (DOKUNMAYIN) ----
type AllStatus = 'pending' | 'active' | 'inactive' | 'deleted';
type ActiveStatus = 'active' | 'pending';

// 'AllStatus' içinden 'ActiveStatus' olanlar ('active', 'pending') çıkarılır.
// Geriye: 'inactive' | 'deleted' kalır.
type InactiveStatus = FilterUnion<AllStatus, ActiveStatus>;

let status1: InactiveStatus = 'inactive';
let status2: InactiveStatus = 'deleted';

// @ts-expect-error - 'pending' (filtrelendi) HATA VERMELİDİR
let errorStatus: InactiveStatus = 'pending';

console.log("Soru 17 Başarılı!", status1, status2);

export {};

