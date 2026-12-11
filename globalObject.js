class AgedPerson {
    printAge() {
        console.log(this.age);
    }
}

class Person {
    name = 'Max';

    constructor() {
        this.age = 30;
    }

    greet() {
        console.log(
            'Hi, I am ' + this.name + ' and I am ' + this.age + ' years old.'
        );
    }
}

Person.prototype.printAge = function() {
    console.log(this.age);
};

Person.describe = function() {
    console.log('Creating persons...');
};

console.dir(Person);

const p = new Person();
p.greet();
p.printAge();

console.log(p.__proto__);
console.log(p.toString());
console.log(p.length);
console.log(Object.prototype.__proto__);