type Admin = {
  name: string;
  permissions: string[];
};

type User = {
  name: string;
  email: string;
};

type AdminUser = Admin & User;

const adminUser: AdminUser = {
  name: "Alice",
  permissions: ["read", "write", "delete"],
  email: "alice@example.com",
};

console.log(adminUser);
