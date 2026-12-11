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

console.dir(Person);

const p = new Person();
p.greet();
p.printAge();
console.log(p.__proto__);
const p2 = new p.__proto__.constructor();
console.log(p2);