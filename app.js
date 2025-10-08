"use strict";

const Person = function (race, name, language) {
  this.race = race;
  this.name = name;
  this.language = language;
};

Person.prototype.speak = function () {
  console.log(`Язык ${this.language} персонажа по имени ${this.name}`);
};

const Ork = function (race, name, language, weapon) {
  Person.call(this, race, name, language);
  this.weapon = weapon;
};

Ork.prototype = Object.create(Person.prototype);
Ork.prototype.constructor = Ork;
Ork.prototype.heat = function () {
  console.log("Ударил!");
};

const Elf = function (race, name, language, cast) {
  Person.call(this, race, name, language);
  this.cast = cast;
};

Elf.prototype = Object.create(Person.prototype);
Elf.prototype.constructor = Elf;
Elf.prototype.spell = function () {
  console.log("Произнёс заклинание!");
};
