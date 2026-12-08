const course = {
  title: "Fullstack JavaScript",
  teacher: "Alona",
  students: ["Anna", "Maria", "Alex"],
  isActive: true,
  details: {
    duration: "7 months",
    level: "Beginner",
    format: "Online",
  },
};
console.log(course.title);
console.log(course.teacher);

console.log(course.details.duration);
console.log(course["details"]["duration"]);

course.students.push("Max", "Kate");
console.log(course.students);

course.isActive = false;
console.log(course.isActive);

course.price = 5000;
console.log(course.price);

course.details.startDate = "14.09.2026";
console.log(course.details.startDate);

delete course.details.format;
console.log(course.details);
console.log(course);

const name = "Olha";
const age = 25;
const city = "Kyiv";
const email = "olha@gmail.com";

const user = {
  name,
  age,
  city,
  email,

  getInfo() {
    return `${this.name} is ${this.age} years old and lives in ${this.city}.`;
  },
};
console.log(user.getInfo());

const order = {
  id: 101,
  customer: "John",
  products: [
    { name: "Laptop", price: 1200, quantity: 1 },
    { name: "Mouse", price: 30, quantity: 2 },
    { name: "Keyboard", price: 80, quantity: 1 },
  ],
  status: "pending",

  addProduct(name, price, quantity) {
    this.products.push({ name, price, quantity });
  },

  changeStatus(newStatus) {
    this.status = newStatus;
  },

  getTotalPrice() {
    let total = 0;
    for (const product of this.products) {
      total += product.price * product.quantity;
    }
    return total;
  },
};
console.log(order.getTotalPrice());
order.addProduct("Monitor", 300, 1);
console.log(order.products);

order.changeStatus("completed");
console.log(order.status);
console.log(order.getTotalPrice());

const employee = {
  firstName: "Anna",
  lastName: "Smith",
  position: "Developer",
  salary: 3000,
  department: "IT",
};
for (const key in employee) {
  console.log(key);
}
for (const key in employee) {
  console.log(employee[key]);
}
console.log(Object.keys(employee));
console.log(Object.values(employee));
console.log(Object.entries(employee));

const vehicle = {
  wheels: 4,
  fuel: "petrol",
  maxSpeed: 200,
};
const car = Object.create(vehicle);
car.brand = "BMW";
car.model = "X5";

for (const key in car) {
  console.log(key, car[key]);
}
for (const key in car) {
  if (car.hasOwnProperty(key)) {
    console.log(key, car[key]);
  }
}
console.log(car.hasOwnProperty("wheels"));

const account = {
  username: "developer",
  balance: 1500,
};
Object.defineProperty(account, "role", {
  value: "admin",
  writable: false,
  configurable: false,
  enumerable: false,
});
console.log(account);
console.log(Object.keys(account));
account.role = "user";
console.log(account.role);

delete account.role;
console.log(account.role);
console.log(Object.getOwnPropertyDescriptors(account));
