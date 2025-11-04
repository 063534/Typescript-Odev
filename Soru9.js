"use strict";
/* Soru 9: Soyut Sınıf (Abstract Class) */
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
}
class Circle extends Shape {
    constructor(radius) {
        super();
        this.radius = radius;
    }
    getArea() {
        return Math.PI * this.radius * this.radius;
    }
}
const circle = new Circle(10);
console.log(circle.getArea());
