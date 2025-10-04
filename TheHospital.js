class Doctor {
  constructor(name, department, specialty, isAvailable) {
    this.name = name;
    this.department = department;
    this.specialty = specialty;
    this.isAvailable = isAvailable;
  }

  showInfo() {
    console.log("Name: " + this.name);
    console.log("Department: " + this.department);
    console.log("Specialty: " + this.specialty);
    console.log("Available: " + (this.isAvailable ? "Yes" : "No"));
    console.log("");
  }
}

let doctors = [];

function registerDoctor() {
  let name = "Dr. Tosin";
  let department = "Dental";
  let specialty = "Child Health";
  let isAvailable = Yes;

  let doctor = new Doctor(name, department, specialty, isAvailable);
  doctors.push(doctor);

  console.log("Doctor registered.\n");
}

function registerPatient() {
  let name = "Somebody";
  let age = 30;
  let gender = "Male";
  let phone = "08051434427";

  console.log("Patient Registered:");
  console.log("Name: " + name);
  console.log("Age: " + age);
  console.log("Gender: " + gender);
  console.log("Phone: " + phone);
  console.log("");
}

function main() {
  registerDoctor();
  registerPatient();

  console.log("Registered Doctors:");
  for (let doctor of doctors) {
    doctor.showInfo();
  }
}

main();