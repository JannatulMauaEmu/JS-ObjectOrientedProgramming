const course = {
  title: 'JavaScript - The Complete Guide',
  rating: 5
};

console.log(Object.getPrototypeOf(course));

Object.setPrototypeOf(course, {
  ...Object.getPrototypeOf(course),
  printRating() {
    console.log(`${this.rating}/5`);
  }
});

course.printRating();

const studentPrototype = {
  printProgress() {
    console.log(this.progress);
  }
};

const student = Object.create(studentPrototype, {
  name: {
    configurable: true,
    enumerable: true,
    value: 'Max',
    writable: true
  }
});

Object.defineProperty(student, 'progress', {
  configurable: true,
  enumerable: true,
  value: 0.8,
  writable: false
});

student.printProgress();
console.log(student);