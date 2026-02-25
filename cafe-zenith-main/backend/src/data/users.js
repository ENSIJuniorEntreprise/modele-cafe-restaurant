import bcrypt from 'bcryptjs';

const users = [
  {
    name: 'Admin User',
    email: 'admin@cafezenith.com',
    password: bcrypt.hashSync('123456', 10),
    role: 'admin',
  },
];

export default users;
