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

  greet = () => {
    console.log(
      'Hi, I am ' + this.name + ' and I am ' + this.age + ' years old.'
    );
  };

}

Person.prototype.printAge = function() {
  console.log(this.age);
};

Person.describe = function() {
  console.log('Creating persons...');
};

console.dir(Person);

const p = new Person();
const p2 = new Person();
p.greet();
console.log(p, p2);
console.log(p.__proto__ === p2.__proto__);

const btn = document.getElementById('btn');
btn.addEventListener('click', p.greet);