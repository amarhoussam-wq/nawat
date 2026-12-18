import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { getMongoDb, isMongoConfigured } from './mongo';
import {
  SEED_ACTIVITIES,
  SEED_CONTACT_INFO,
  SEED_FOUNDER,
  SEED_INITIATIVES,
  SEED_PROGRAMS,
} from './seed';
import type {
  Activity,
  AdminStats,
  ContactMessage,
  ContactStatus,
  FounderProfile,
  Initiative,
  Program,
  SiteContactInfo,
  SubmissionStatus,
  YouthSubmission,
} from './types';

interface LocalDatabase {
  programs: Program[];
  initiatives: Initiative[];
  activities: Activity[];
  youth_submissions: YouthSubmission[];
  contact_messages: ContactMessage[];
  founder_profile: FounderProfile;
  contact_info: SiteContactInfo;
}

const LOCAL_DB_PATH = path.resolve(process.cwd(), 'data', 'local-db.json');

async function readLocalDb(): Promise<LocalDatabase> {
  try {
    const raw = await fs.readFile(LOCAL_DB_PATH, 'utf8');
    return JSON.parse(raw) as LocalDatabase;
  } catch {
    const initial: LocalDatabase = {
      programs: SEED_PROGRAMS,
      initiatives: SEED_INITIATIVES,
      activities: SEED_ACTIVITIES,
      youth_submissions: [],
      contact_messages: [],
      founder_profile: SEED_FOUNDER,
      contact_info: SEED_CONTACT_INFO,
    };
    await writeLocalDb(initial);
    return initial;
  }
}

async function writeLocalDb(data: LocalDatabase): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_DB_PATH), { recursive: true });
  await fs.writeFile(LOCAL_DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function stripMongoId<T>(doc: T & { _id?: unknown }): T {
  const copy = { ...doc };
  delete copy._id;
  return copy as T;
}

// ---------------- PROGRAMS ----------------

export async function getPrograms(includeInactive = false): Promise<Program[]> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection<Program>('programs');
      const count = await col.countDocuments();
      if (count === 0) {
        await col.insertMany(SEED_PROGRAMS.map((p) => ({ ...p })));
      }
      const filter = includeInactive ? {} : { is_active: true };
      const docs = await col.find(filter).sort({ order_index: 1 }).toArray();
      return docs.map(stripMongoId);
    }
  }
  const db = await readLocalDb();
  const list = [...db.programs].sort((a, b) => a.order_index - b.order_index);
  return includeInactive ? list : list.filter((p) => p.is_active);
}

export async function updateProgram(
  id: string,
  updates: Partial<Program>
): Promise<Program | null> {
  const now = new Date().toISOString();
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const res = await db
        .collection<Program>('programs')
        .findOneAndUpdate(
          { id },
          { $set: { ...updates, updated_at: now } },
          { returnDocument: 'after' }
        );
      return res ? stripMongoId(res) : null;
    }
  }
  const db = await readLocalDb();
  const idx = db.programs.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  db.programs[idx] = { ...db.programs[idx], ...updates, updated_at: now };
  await writeLocalDb(db);
  return db.programs[idx];
}

// ---------------- INITIATIVES ----------------

export async function getInitiatives(): Promise<Initiative[]> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection<Initiative>('initiatives');
      const count = await col.countDocuments();
      if (count === 0) {
        await col.insertMany(SEED_INITIATIVES.map((i) => ({ ...i })));
      }
      const docs = await col.find({}).sort({ created_at: -1 }).toArray();
      return docs.map(stripMongoId);
    }
  }
  const db = await readLocalDb();
  return [...db.initiatives].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function createInitiative(
  input: Omit<Initiative, 'id' | 'created_at' | 'updated_at'>
): Promise<Initiative> {
  const now = new Date().toISOString();
  const record: Initiative = {
    ...input,
    id: crypto.randomUUID(),
    created_at: now,
    updated_at: now,
  };
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      await db.collection<Initiative>('initiatives').insertOne({ ...record });
      return record;
    }
  }
  const db = await readLocalDb();
  db.initiatives.unshift(record);
  await writeLocalDb(db);
  return record;
}

export async function updateInitiative(
  id: string,
  updates: Partial<Initiative>
): Promise<Initiative | null> {
  const now = new Date().toISOString();
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const res = await db
        .collection<Initiative>('initiatives')
        .findOneAndUpdate(
          { id },
          { $set: { ...updates, updated_at: now } },
          { returnDocument: 'after' }
        );
      return res ? stripMongoId(res) : null;
    }
  }
  const db = await readLocalDb();
  const idx = db.initiatives.findIndex((i) => i.id === id);
  if (idx === -1) return null;
  db.initiatives[idx] = { ...db.initiatives[idx], ...updates, updated_at: now };
  await writeLocalDb(db);
  return db.initiatives[idx];
}

export async function deleteInitiative(id: string): Promise<boolean> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const res = await db.collection<Initiative>('initiatives').deleteOne({ id });
      return res.deletedCount > 0;
    }
  }
  const db = await readLocalDb();
  const before = db.initiatives.length;
  db.initiatives = db.initiatives.filter((i) => i.id !== id);
  await writeLocalDb(db);
  return db.initiatives.length < before;
}

// ---------------- ACTIVITIES ----------------

export async function getActivities(): Promise<Activity[]> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection<Activity>('activities');
      const count = await col.countDocuments();
      if (count === 0) {
        await col.insertMany(SEED_ACTIVITIES.map((a) => ({ ...a })));
      }
      const docs = await col.find({}).sort({ created_at: -1 }).toArray();
      return docs.map(stripMongoId);
    }
  }
  const db = await readLocalDb();
  return [...db.activities].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function createActivity(
  input: Omit<Activity, 'id' | 'created_at' | 'updated_at'>
): Promise<Activity> {
  const now = new Date().toISOString();
  const record: Activity = {
    ...input,
    id: crypto.randomUUID(),
    created_at: now,
    updated_at: now,
  };
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      await db.collection<Activity>('activities').insertOne({ ...record });
      return record;
    }
  }
  const db = await readLocalDb();
  db.activities.unshift(record);
  await writeLocalDb(db);
  return record;
}

export async function deleteActivity(id: string): Promise<boolean> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const res = await db.collection<Activity>('activities').deleteOne({ id });
      return res.deletedCount > 0;
    }
  }
  const db = await readLocalDb();
  const before = db.activities.length;
  db.activities = db.activities.filter((a) => a.id !== id);
  await writeLocalDb(db);
  return db.activities.length < before;
}

// ---------------- YOUTH SUBMISSIONS (PRIVATE) ----------------

export async function getSubmissions(): Promise<YouthSubmission[]> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const docs = await db
        .collection<YouthSubmission>('youth_submissions')
        .find({})
        .sort({ created_at: -1 })
        .toArray();
      return docs.map(stripMongoId);
    }
  }
  const db = await readLocalDb();
  return [...db.youth_submissions].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function createSubmission(
  input: Omit<YouthSubmission, 'id' | 'status' | 'admin_notes' | 'created_at' | 'updated_at'>
): Promise<YouthSubmission> {
  const now = new Date().toISOString();
  const record: YouthSubmission = {
    ...input,
    id: crypto.randomUUID(),
    status: 'New',
    admin_notes: '',
    created_at: now,
    updated_at: now,
  };
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      await db.collection<YouthSubmission>('youth_submissions').insertOne({ ...record });
      return record;
    }
  }
  const db = await readLocalDb();
  db.youth_submissions.unshift(record);
  await writeLocalDb(db);
  return record;
}

export async function updateSubmissionStatus(
  id: string,
  status: SubmissionStatus,
  adminNotes?: string
): Promise<YouthSubmission | null> {
  const now = new Date().toISOString();
  const patch: Partial<YouthSubmission> = { status, updated_at: now };
  if (typeof adminNotes === 'string') patch.admin_notes = adminNotes;

  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const res = await db
        .collection<YouthSubmission>('youth_submissions')
        .findOneAndUpdate({ id }, { $set: patch }, { returnDocument: 'after' });
      return res ? stripMongoId(res) : null;
    }
  }
  const db = await readLocalDb();
  const idx = db.youth_submissions.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  db.youth_submissions[idx] = { ...db.youth_submissions[idx], ...patch };
  await writeLocalDb(db);
  return db.youth_submissions[idx];
}

// ---------------- CONTACT MESSAGES (PRIVATE) ----------------

export async function getContactMessages(): Promise<ContactMessage[]> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const docs = await db
        .collection<ContactMessage>('contact_messages')
        .find({})
        .sort({ created_at: -1 })
        .toArray();
      return docs.map(stripMongoId);
    }
  }
  const db = await readLocalDb();
  return [...db.contact_messages].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function createContactMessage(
  input: Omit<ContactMessage, 'id' | 'status' | 'created_at'>
): Promise<ContactMessage> {
  const record: ContactMessage = {
    ...input,
    id: crypto.randomUUID(),
    status: 'unread',
    created_at: new Date().toISOString(),
  };
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      await db.collection<ContactMessage>('contact_messages').insertOne({ ...record });
      return record;
    }
  }
  const db = await readLocalDb();
  db.contact_messages.unshift(record);
  await writeLocalDb(db);
  return record;
}

export async function updateContactMessageStatus(
  id: string,
  status: ContactStatus
): Promise<ContactMessage | null> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const res = await db
        .collection<ContactMessage>('contact_messages')
        .findOneAndUpdate({ id }, { $set: { status } }, { returnDocument: 'after' });
      return res ? stripMongoId(res) : null;
    }
  }
  const db = await readLocalDb();
  const idx = db.contact_messages.findIndex((m) => m.id === id);
  if (idx === -1) return null;
  db.contact_messages[idx] = { ...db.contact_messages[idx], status };
  await writeLocalDb(db);
  return db.contact_messages[idx];
}

// ---------------- SITE CONTENT (FOUNDER & CONTACT INFO) ----------------

interface SiteContentDoc<T> {
  key: string;
  value_json: T;
  updated_at: string;
}

export async function getFounderProfile(): Promise<FounderProfile> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const doc = await db
        .collection<SiteContentDoc<FounderProfile>>('site_content')
        .findOne({ key: 'founder_profile' });
      if (doc?.value_json) return doc.value_json;
      return SEED_FOUNDER;
    }
  }
  const db = await readLocalDb();
  return db.founder_profile || SEED_FOUNDER;
}

export async function updateFounderProfile(profile: FounderProfile): Promise<FounderProfile> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      await db.collection<SiteContentDoc<FounderProfile>>('site_content').updateOne(
        { key: 'founder_profile' },
        {
          $set: {
            key: 'founder_profile',
            value_json: profile,
            updated_at: new Date().toISOString(),
          },
        },
        { upsert: true }
      );
      return profile;
    }
  }
  const db = await readLocalDb();
  db.founder_profile = profile;
  await writeLocalDb(db);
  return profile;
}

export async function getSiteContactInfo(): Promise<SiteContactInfo> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      const doc = await db
        .collection<SiteContentDoc<SiteContactInfo>>('site_content')
        .findOne({ key: 'contact_info' });
      if (doc?.value_json) return doc.value_json;
      return SEED_CONTACT_INFO;
    }
  }
  const db = await readLocalDb();
  return db.contact_info || SEED_CONTACT_INFO;
}

export async function updateSiteContactInfo(info: SiteContactInfo): Promise<SiteContactInfo> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    if (db) {
      await db.collection<SiteContentDoc<SiteContactInfo>>('site_content').updateOne(
        { key: 'contact_info' },
        {
          $set: {
            key: 'contact_info',
            value_json: info,
            updated_at: new Date().toISOString(),
          },
        },
        { upsert: true }
      );
      return info;
    }
  }
  const db = await readLocalDb();
  db.contact_info = info;
  await writeLocalDb(db);
  return info;
}

// ---------------- ADMIN STATS (REAL DB COUNTS ONLY) ----------------

export async function getAdminStats(): Promise<AdminStats> {
  const [programs, initiatives, activities, submissions, messages] = await Promise.all([
    getPrograms(true),
    getInitiatives(),
    getActivities(),
    getSubmissions(),
    getContactMessages(),
  ]);

  return {
    totalInitiatives: initiatives.length,
    proposedInitiatives: initiatives.filter((i) => i.status === 'proposed').length,
    inProgressInitiatives: initiatives.filter((i) => i.status === 'in_progress').length,
    completedInitiatives: initiatives.filter((i) => i.status === 'completed').length,
    totalPrograms: programs.length,
    totalActivities: activities.length,
    totalSubmissions: submissions.length,
    newSubmissions: submissions.filter((s) => s.status === 'New').length,
    totalMessages: messages.length,
    unreadMessages: messages.filter((m) => m.status === 'unread').length,
  };
}
