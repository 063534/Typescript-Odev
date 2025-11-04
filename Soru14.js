"use strict";
/* Soru 14 */
Object.defineProperty(exports, "__esModule", { value: true });
const config = {
    api: { url: "http://..." },
    features: ["A", "B"]
};
// @ts-expect-error
config.api.url = "yeni-url";
// @ts-expect-error
config.features.push("C");
console.log("Soru 14 Başarılı!", config.api.url);
