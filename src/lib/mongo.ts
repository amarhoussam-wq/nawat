import { MongoClient, type Db } from 'mongodb';

let clientPromise: Promise<MongoClient> | null = null;

function getMongoUri(): string {
  return (import.meta.env.MONGODB_URI || process.env.MONGODB_URI || '').trim();
}

function getMongoDbName(): string {
  return (import.meta.env.MONGODB_DB_NAME || process.env.MONGODB_DB_NAME || 'nawat').trim();
}

export function isMongoConfigured(): boolean {
  return Boolean(getMongoUri());
}

export async function getMongoDb(): Promise<Db | null> {
  const uri = getMongoUri();
  if (!uri) return null;

  if (!clientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    });
    clientPromise = client.connect().catch((err) => {
      clientPromise = null;
      throw err;
    });
  }

  const client = await clientPromise;
  return client.db(getMongoDbName());
}
