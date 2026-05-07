// Base class: Animal
export class Animal {
  id: string;
  name: string;
  species: string; // e.g., "Perro", "Gato", "Conejo", etc.
  breed: string;
  age: number;
  weight: number; // kg
  height: number; // cm

  constructor(
    id: string,
    name: string,
    species: string,
    breed: string,
    age: number,
    weight: number,
    height: number
  ) {
    this.id = id;
    this.name = name;
    this.species = species;
    this.breed = breed;
    this.age = age;
    this.weight = weight;
    this.height = height;
  }
}
