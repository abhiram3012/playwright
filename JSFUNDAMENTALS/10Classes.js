class Animal {
  speak() {
    console.log("The animal makes a sound");
  }
}

class Dog extends Animal {
  speak() {
    console.log("The dog barks");
  }
}

class Cat extends Animal {
  speak() {
    console.log("The cat meows");
  }
}

class Cow extends Animal {
  speak() {
    console.log("The cow moos");
  }
}

function makeAnimalSpeak(animal) {
  animal.speak();
}

const dog = new Dog();
const cat = new Cat();
const cow = new Cow();

makeAnimalSpeak(dog);  // "The dog barks"
makeAnimalSpeak(cat);  // "The cat meows"
makeAnimalSpeak(cow);  // "The cow moos"

class Shape {
  area() {
    throw new Error("This method must be overridden");
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  area() {
    return Math.PI * Math.pow(this.radius, 2);  // Area of a circle: πr²
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  area() {
    return this.width * this.height;  // Area of a rectangle: width * height
  }
}

function printArea(shape) {
  console.log("Area of the shape: ", shape.area());
}

const circle = new Circle(5);
const rectangle = new Rectangle(10, 20);

printArea(circle);     // "Area of the shape: 78.53981633974483"
printArea(rectangle);  // "Area of the shape: 200"
