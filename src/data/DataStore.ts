import { Doctor } from '../models/Doctor';
import { Mascota } from '../models/Mascota';

// Simple in-memory data store for the app
class DataStore {
  mascotas: Mascota[] = [];
  doctors: Doctor[] = [];
  currentDoctor: Doctor | null = null;

  // Mascotas
  addMascota(mascota: Mascota) {
    this.mascotas.push(mascota);
  }

  getMascota(id: string): Mascota | undefined {
    return this.mascotas.find((m) => m.id === id);
  }

  getAllMascotas(): Mascota[] {
    return [...this.mascotas];
  }

  updateMascota(id: string, updated: Partial<Mascota>) {
    const index = this.mascotas.findIndex((m) => m.id === id);
    if (index !== -1) {
      const existing = this.mascotas[index];
      // Manually copy fields to preserve methods
      if (updated.name !== undefined) existing.name = updated.name;
      if (updated.species !== undefined) existing.species = updated.species;
      if (updated.breed !== undefined) existing.breed = updated.breed;
      if (updated.age !== undefined) existing.age = updated.age;
      if (updated.weight !== undefined) existing.weight = updated.weight;
      if (updated.height !== undefined) existing.height = updated.height;
      if (updated.ownerName !== undefined) existing.ownerName = updated.ownerName;
      if (updated.ownerPhone !== undefined) existing.ownerPhone = updated.ownerPhone;
      if (updated.color !== undefined) existing.color = updated.color;
      if (updated.historial !== undefined) existing.historial = updated.historial;
    }
  }

  deleteMascota(id: string) {
    this.mascotas = this.mascotas.filter((m) => m.id !== id);
  }

  // Doctors
  addDoctor(doctor: Doctor) {
    this.doctors.push(doctor);
  }

  getDoctor(id: string): Doctor | undefined {
    return this.doctors.find((d) => d.id === id);
  }

  getAllDoctors(): Doctor[] {
    return [...this.doctors];
  }

  updateDoctor(id: string, updated: Partial<Doctor>) {
    const index = this.doctors.findIndex((d) => d.id === id);
    if (index !== -1) {
      const existing = this.doctors[index];
      if (updated.name !== undefined) existing.name = updated.name;
      if (updated.email !== undefined) existing.email = updated.email;
      if (updated.password !== undefined) existing.password = updated.password;
      if (updated.specialty !== undefined) existing.specialty = updated.specialty;
      if (updated.licenseNumber !== undefined) existing.licenseNumber = updated.licenseNumber;
      if (updated.phone !== undefined) existing.phone = updated.phone;
    }
  }

  deleteDoctor(id: string) {
    this.doctors = this.doctors.filter((d) => d.id !== id);
  }

  findDoctorByEmail(email: string): Doctor | undefined {
    return this.doctors.find((d) => d.email === email);
  }

  // Auth
  login(email: string, password: string): boolean {
    const doctor = this.findDoctorByEmail(email);
    if (doctor && doctor.login(email, password)) {
      this.currentDoctor = doctor;
      return true;
    }
    return false;
  }

  logout() {
    this.currentDoctor = null;
  }

  isLoggedIn(): boolean {
    return this.currentDoctor !== null;
  }
}

export const dataStore = new DataStore();

