import argon2 from 'argon2';
import { Admin } from 'common';
import generator from 'generate-password';
import { DataSource } from 'typeorm';

const email = 'email@example.com';
const password = generator.generate({ numbers: true });

const dataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'username',
  password: 'password',
  database: 'database',
  entities: [Admin],
});
await dataSource.initialize();

const repository = dataSource.manager.getRepository(Admin);
const alreadyExists = await repository.existsBy({ username: email });
if (alreadyExists) {
  console.log(`Administrator account already exists with email: ${email}`);
  process.exit(0);
}
const hashedPassword = await argon2.hash(password);
const row = repository.create({ username: email, password: hashedPassword });
await repository.insert(row);
console.log(`Administrator account created with email: ${email} and password: ${password}`);
process.exit(0);
