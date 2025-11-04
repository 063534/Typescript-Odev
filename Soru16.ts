/* Soru 16 */

// --- Şablon ve Çözüm ---
// Brand<K, T> tipi, K tipini alır ve __brand: T ile genişleterek
// onu benzersiz (unique) bir nominal tip yapar.
type Brand<K, T> = K & { __brand: T };

// UserID, temelde string'dir ancak "__brand: 'User'" içerir.
type UserID = Brand<string, "User">;

// PostID, temelde string'dir ancak "__brand: 'Post'" içerir.
type PostID = Brand<string, "Post">;


// ---- KOD BLOKU (DOKUNMAYIN) ----
function logID(id: string) { console.log(id); }

let userID = "user-123" as UserID;
let postID = "post-456" as PostID;

// String'e atanabilir (çünkü temelde string'dir)
logID(userID); 
logID(postID); 

// @ts-expect-error - Hata vermesi beklenir
// Farklı marka (brand) tipleri birbirine atanamaz (User != Post).
userID = postID;

console.log("Soru 16 Başarılı!");
// (Ekran çıktısı bağlantısı: https://pastecode.io/s/58ktghr0)

export {};
