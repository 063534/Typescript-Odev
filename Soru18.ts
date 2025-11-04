/* Soru 18 */

// --- Çözüm ---

// Bu tip, TypeScript'in 'infer' özelliğini ve rekürsif kontrolü kullanır.
// Okunuşu:
// "T bir fonksiyon ise:
//  - Eğer T, ilk parametresi (A) ve kalan parametreleri (B) olan bir fonksiyon ise,
//    rekürsif olarak 'LastParameter' tipini kalan parametrelere (T extends (...args: B) => any) uygula.
//  - Eğer T, sadece tek bir parametre (A) alan bir fonksiyon ise,
//    A tipini (son parametre) döndür.
//  - Değilse, never döndür."
//
// NOT: Bu karmaşık rekürsif çözüm yerine, parametreleri diziye dönüştürüp
// son elemanı seçmek daha temizdir, ancak bu alıştırma rekürsif infer mantığını gösterir.
//
// Ancak en basit ve yaygın yol (sınav için pratik çözüm):
type LastParameter<T extends (...args: any) => any> = T extends (
    ...args: infer A
  ) => any
    ? A extends [...rest: any[], last: infer L]
      ? L
      : never
    : never;
  
  
  // ---- KOD BLOKU (DOKUNMAYIN) ----
  const fn1 = (a: string, b: number, c: boolean) => {};
  const fn2 = (a: Date) => {};
  
  // LastParameter<typeof fn1> -> boolean olmalı
  let p1: LastParameter<typeof fn1> = true;
  
  // LastParameter<typeof fn2> -> Date olmalı
  let p2: LastParameter<typeof fn2> = new Date();
  
  // @ts-expect-error - 'fn1'in son parametresi 'boolean', 'string' değil
  let errorP: LastParameter<typeof fn1> = "string";
  
  console.log("Soru 18 Başarılı!", p1);
  // (Ekran çıktısı bağlantısı: https://pastecode.io/s/zs999065)
  
  export {};
  