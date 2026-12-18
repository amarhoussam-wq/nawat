import type { APIRoute } from 'astro';
import { getAdminSession } from '../../../lib/auth';
import {
  getFounderProfile,
  getSiteContactInfo,
  updateFounderProfile,
  updateSiteContactInfo,
} from '../../../lib/db';
import { cleanString } from '../../../lib/validation';

export const PATCH: APIRoute = async ({ request, cookies }) => {
  if (!getAdminSession(cookies)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const type = cleanString(body.type, 30);

  if (type === 'founder') {
    const current = await getFounderProfile();
    const field = cleanString(body.field, 40) as keyof typeof current;
    const ar = cleanString(body.ar, 1500);
    const fr = cleanString(body.fr, 1500);
    const en = cleanString(body.en, 1500);
    if (!current[field]) {
      return new Response(JSON.stringify({ error: 'Invalid founder profile field.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    const updated = {
      ...current,
      [field]: {
        ar: ar || current[field].ar,
        fr: fr || current[field].fr,
        en: en || current[field].en,
      },
    };
    await updateFounderProfile(updated);
    return new Response(JSON.stringify({ ok: true, founder: updated }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (type === 'contact_info') {
    const current = await getSiteContactInfo();
    const updated = {
      ...current,
      email: cleanString(body.email, 160) || current.email,
      facebook_url: cleanString(body.facebook_url, 300),
      instagram_url: cleanString(body.instagram_url, 300),
      linkedin_url: cleanString(body.linkedin_url, 300),
      x_url: cleanString(body.x_url, 300),
    };
    await updateSiteContactInfo(updated);
    return new Response(JSON.stringify({ ok: true, contact_info: updated }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ error: 'Invalid content update type.' }), {
    status: 400,
    headers: { 'Content-Type': 'application/json' },
  });
};
