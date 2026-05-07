import { Animal } from './Animal';

// Mascota inherits from Animal
export interface HistorialEntry {
  id: string;
  date: string;
  diagnosis: string;
  description: string;
  weight: number;
  height: number;
  temperature?: number;
  medication?: string;
  notes?: string;
  doctorId: string;
}

export class Mascota extends Animal {
  ownerName: string;
  ownerPhone: string;
  color: string;
  historial: HistorialEntry[];

  constructor(
    id: string,
    name: string,
    species: string,
    breed: string,
    age: number,
    weight: number,
    height: number,
    ownerName: string,
    ownerPhone: string,
    color: string
  ) {
    super(id, name, species, breed, age, weight, height);
    this.ownerName = ownerName;
    this.ownerPhone = ownerPhone;
    this.color = color;
    this.historial = [];
  }

  addHistorialEntry(entry: HistorialEntry) {
    this.historial.push(entry);
  }
}
