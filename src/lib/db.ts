import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {
  SEED_ACTIVITIES,
  SEED_CONTACT_INFO,
  SEED_FOUNDER,
  SEED_INITIATIVES,
  SEED_PROGRAMS,
} from './seed';
import { getSupabaseAdminClient, isSupabaseConfigured } from './supabase';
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

// ---------------- PROGRAMS ----------------

export async function getPrograms(includeInactive = false): Promise<Program[]> {
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      let query = sb.from('programs').select('*').order('order_index', { ascending: true });
      if (!includeInactive) query = query.eq('is_active', true);
      const { data, error } = await query;
      if (!error && data && data.length > 0) return data as Program[];
      if (!error && data && data.length === 0) return SEED_PROGRAMS;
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
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb
        .from('programs')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
      if (!error && data) return data as Program;
    }
  }
  const db = await readLocalDb();
  const idx = db.programs.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  db.programs[idx] = { ...db.programs[idx], ...updates, updated_at: new Date().toISOString() };
  await writeLocalDb(db);
  return db.programs[idx];
}

// ---------------- INITIATIVES ----------------

export async function getInitiatives(): Promise<Initiative[]> {
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb
        .from('initiatives')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) return data as Initiative[];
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
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb.from('initiatives').insert(record).select().single();
      if (!error && data) return data as Initiative;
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
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb
        .from('initiatives')
        .update({ ...updates, updated_at: now })
        .eq('id', id)
        .select()
        .single();
      if (!error && data) return data as Initiative;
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
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { error } = await sb.from('initiatives').delete().eq('id', id);
      if (!error) return true;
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
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb
        .from('activities')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) return data as Activity[];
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
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb.from('activities').insert(record).select().single();
      if (!error && data) return data as Activity;
    }
  }
  const db = await readLocalDb();
  db.activities.unshift(record);
  await writeLocalDb(db);
  return record;
}

export async function deleteActivity(id: string): Promise<boolean> {
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { error } = await sb.from('activities').delete().eq('id', id);
      if (!error) return true;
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
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb
        .from('youth_submissions')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) return data as YouthSubmission[];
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
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb.from('youth_submissions').insert(record).select().single();
      if (!error && data) return data as YouthSubmission;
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

  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb
        .from('youth_submissions')
        .update(patch)
        .eq('id', id)
        .select()
        .single();
      if (!error && data) return data as YouthSubmission;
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
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) return data as ContactMessage[];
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
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb.from('contact_messages').insert(record).select().single();
      if (!error && data) return data as ContactMessage;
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
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb
        .from('contact_messages')
        .update({ status })
        .eq('id', id)
        .select()
        .single();
      if (!error && data) return data as ContactMessage;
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

export async function getFounderProfile(): Promise<FounderProfile> {
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb
        .from('site_content')
        .select('value_json')
        .eq('key', 'founder_profile')
        .single();
      if (!error && data?.value_json) return data.value_json as FounderProfile;
    }
  }
  const db = await readLocalDb();
  return db.founder_profile || SEED_FOUNDER;
}

export async function updateFounderProfile(profile: FounderProfile): Promise<FounderProfile> {
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      await sb.from('site_content').upsert({
        key: 'founder_profile',
        value_json: profile,
        updated_at: new Date().toISOString(),
      });
    }
  }
  const db = await readLocalDb();
  db.founder_profile = profile;
  await writeLocalDb(db);
  return profile;
}

export async function getSiteContactInfo(): Promise<SiteContactInfo> {
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      const { data, error } = await sb
        .from('site_content')
        .select('value_json')
        .eq('key', 'contact_info')
        .single();
      if (!error && data?.value_json) return data.value_json as SiteContactInfo;
    }
  }
  const db = await readLocalDb();
  return db.contact_info || SEED_CONTACT_INFO;
}

export async function updateSiteContactInfo(info: SiteContactInfo): Promise<SiteContactInfo> {
  if (isSupabaseConfigured()) {
    const sb = getSupabaseAdminClient();
    if (sb) {
      await sb.from('site_content').upsert({
        key: 'contact_info',
        value_json: info,
        updated_at: new Date().toISOString(),
      });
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
