import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test from 'node:test';
import { POST } from '../src/app/api/contact/route.ts';

test('one notification flags unconfirmed intake without losing a submission or exposing CRM details', async t => {
  const submissionId = randomUUID();
  const env = { CRM_LEADS_URL:'https://crm.invalid/leads', CRM_INTAKE_KEY:'fixture',
    RESEND_API_KEY:'fixture', CONTACT_TO_EMAIL:'operations@example.invalid' };
  const previous = new Map(Object.keys(env).map(key => [key, process.env[key]]));
  Object.assign(process.env, env);
  t.after(() => { for (const [key,value] of previous) if (value === undefined) delete process.env[key]; else process.env[key]=value; });
  let crm = 201;
  let email = 200;
  const notices = [];
  const warnings = [];
  t.mock.method(console,'warn',(...args) => warnings.push(args));
  t.mock.method(globalThis,'fetch',async (url,init) => {
    if (url === env.CRM_LEADS_URL) {
      assert.equal(init.headers['Idempotency-Key'], submissionId);
      if (crm === 0) throw new Error('unknown acceptance');
      return Response.json({id:'lead',booking_url:'https://cal.com/example'},{status:crm});
    }
    assert.equal(url,'https://api.resend.com/emails');
    notices.push(JSON.parse(init.body));
    return new Response(null,{ status:email });
  });
  const submit = () => POST(new Request('https://site.invalid/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({services:['not-sure'],name:'Synthetic',email:'sample@example.invalid',submissionId})}));
  const first = await submit();
  assert.deepEqual(await first.json(), {ok:true,leadId:'lead',bookingUrl:'https://cal.com/example'});
  assert.doesNotMatch(notices[0].subject,/Check CRM/);
  for (crm of [503,0]) {
    assert.deepEqual(await (await submit()).json(), {ok:true});
    assert.match(notices.at(-1).subject,/Check CRM/);
    assert.ok(notices.at(-1).text.includes(submissionId));
    assert.equal(warnings.at(-1)[1].submissionId,submissionId);
    assert.ok(!JSON.stringify(warnings).includes('sample@'));
  }
  email = 500;
  assert.equal((await submit()).status,502);
  crm = 201;
  assert.equal((await submit()).status,200);
  assert.equal(notices.length,5);
});

test('CRM receives the opted-in recipient zone and server-recorded consent, never a guessed zone', async t => {
  const env = { CRM_LEADS_URL: 'https://crm.invalid/leads', CRM_INTAKE_KEY: 'fixture',
    RESEND_API_KEY: '', CONTACT_WEBHOOK_URL: '' };
  const previous = new Map(Object.keys(env).map(key => [key, process.env[key]]));
  Object.assign(process.env, env);
  t.after(() => {
    for (const [key, value] of previous) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
  const forms = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(url, env.CRM_LEADS_URL);
    forms.push(JSON.parse(init.body).form);
    return Response.json({ id: 'lead' }, { status: 201 });
  });
  async function submit(timeZone, smsOptIn = true) {
    const result = await POST(new Request('https://site.invalid/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-real-ip': '192.0.2.7' },
      body: JSON.stringify({ services: ['not-sure'], name: 'Synthetic', email: 'sample@example.invalid',
        smsOptIn, timeZone, phone: '(312) 555-0123', submissionId: randomUUID() }),
    }));
    assert.equal(result.status, 200);
    return forms.at(-1);
  }
  const form = await submit('America/Denver');
  assert.equal(form.timeZone, 'America/Denver');
  assert.equal(form.smsConsent.number, '+13125550123');
  assert.equal(form.smsConsent.source, 'https://mragentix.ai/#contact');
  assert.ok(Number.isFinite(Date.parse(form.smsConsent.recordedAt)));
  for (const zone of [undefined, 'Not/AZone', '+04:00']) {
    assert.equal((await submit(zone)).timeZone, undefined);
  }
  const noSms = await submit('America/Denver', false);
  assert.equal(noSms.timeZone, undefined);
  assert.deepEqual(noSms.smsConsent, { optedIn: false });
});
