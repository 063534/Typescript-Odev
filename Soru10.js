"use strict";
/* Soru 10: Statik Özellikler ve Metotlar */
Object.defineProperty(exports, "__esModule", { value: true });
class MathHelper {
    static calculateCircumference(radius) {
        return 2 * MathHelper.PI * radius;
    }
}
MathHelper.PI = 3.14159;
console.log(MathHelper.PI);
console.log(MathHelper.calculateCircumference(10));
