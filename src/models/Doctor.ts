export class Doctor {
  id: string;
  name: string;
  email: string;
  password: string;
  specialty: string;
  licenseNumber: string;
  phone: string;

  constructor(
    id: string,
    name: string,
    email: string,
    password: string,
    specialty: string,
    licenseNumber: string,
    phone: string
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.specialty = specialty;
    this.licenseNumber = licenseNumber;
    this.phone = phone;
  }

  login(email: string, password: string): boolean {
    return this.email === email && this.password === password;
  }
}
