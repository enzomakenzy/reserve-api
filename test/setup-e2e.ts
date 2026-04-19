import "dotenv/config";
import { execSync } from "child_process";
import { randomUUID } from "crypto";
import { Client } from "pg";

let databaseUrl: string;
const schema = randomUUID();

function generateUniqueDatabaseUrl(schema: string) {
  if (!process.env.DATABASE_URL) {
    throw new Error("Please provider a DATABASE_URL environmnet variable.");
  }

  const url = new URL(process.env.DATABASE_URL);

  url.searchParams.set("schema", schema);
  url.searchParams.set("options", `-c search_path=${schema}`);

  return url.toString();
}

beforeAll(async () => {
  databaseUrl = generateUniqueDatabaseUrl(schema);

  process.env.DATABASE_URL = databaseUrl;

  execSync("npx prisma migrate deploy");

  process.env.DATABASE_SCHEMA = schema;
});

afterAll(async () => {
  const client = new Client({
    connectionString: databaseUrl
  });

  await client.connect();
  await client.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);
  await client.end();
});
