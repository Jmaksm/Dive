const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

// Minimal Document Object Model substitute for the elements and events used by account.js
class Element {
  constructor(id = '') { this.id = id; this.listeners = {}; this.hidden = false; this.value = ''; this.validity = { valid: true }; this.textContent = ''; }
  set innerHTML(html) { for (const match of html.matchAll(/id="([^"]+)"/g)) { elements[match[1]] = new Element(match[1]); } }
  setAttribute() {} append() {} showModal() { this.open = true; } close() { this.open = false; if (this.listeners.close) this.listeners.close(); }
  querySelector() { return new Element(); }
  addEventListener(name, callback) { this.listeners[name] = callback; }
  async click() { if (this.listeners.click) return this.listeners.click({preventDefault(){}}); }
}
const elements = {}, nav = new Element('nav');
const doc = { querySelector(selector) { return selector === '#top-navbar nav' ? nav : elements[selector.slice(1)]; }, createElement() { return new Element(); }, getElementById(id) { return elements[id]; }, body: new Element('body') };

// Format local dates and prepare two consecutive check-ins before today
const day = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const now = new Date(), yesterday = new Date(now.getFullYear(),now.getMonth(),now.getDate()-1,12), before = new Date(now.getFullYear(),now.getMonth(),now.getDate()-2,12);
let listener, restored, inserted = [], saved = [];
const user = {id:'person-a', email:'a@example.com', created_at:now.toISOString()};

// Simulate Supabase responses and record writes without contacting a database
const db = {
  auth: {onAuthStateChange(cb) { listener = cb; }},
  from(table) { return {
    select() { return {eq() { return table === 'dive_profiles' ? {maybeSingle: async () => ({data:{topic:'Biology',current_level:0,target_level:2,bookcase:[{title:'A book'}]},error:null})} : Promise.resolve({data:[{learning_date:day(before)},{learning_date:day(yesterday)}],error:null}); }}; },
    async upsert(value) { saved.push(value); return {error:null}; },
    async insert(value) { inserted.push(value); return {error:null}; }
  }; }
};

// Supply the browser globals and account bridge expected by account.js
const win = {DIVE_SUPABASE:{url:'https://example.test',publishableKey:'test-public'}, supabase:{createClient:()=>db}, createDiveAquarium:()=>({start(){},stop(){}}), DiveAccountBridge:{snapshot:()=>({topic:'Biology',currentLevel:0,targetLevel:2,bookcase:[{title:'A book'}]}),restore:async value=>{restored=value;},reset:async()=>{}}};
const context = {document:doc, window:win, console, setTimeout, clearTimeout, Date, location:{origin:'https://example.test',pathname:'/Dive/'}};

// Load the account code into the simulated browser environment
vm.runInNewContext(fs.readFileSync('account.js','utf8'),context);
(async () => {
  // Simulate signing in and wait for the saved profile to load
  await win.DiveAccount.start(); listener('SIGNED_IN',{user});
  await new Promise(resolve=>setTimeout(resolve,20));
  assert.equal(restored.topic,'Biology'); assert.equal(restored.bookcase[0].title,'A book');
  assert.equal(elements['dive-streak-badge'].textContent,2);
  
  // Check that today's learning day extends the streak
  await elements['dive-checkin'].click();
  assert.equal(inserted[0].user_id,'person-a'); assert.equal(inserted[0].learning_date,day(now));
  assert.equal(elements['dive-streak-badge'].textContent,3);
  
  // A second check-in on the same day must not create another record.
  await elements['dive-checkin'].click(); assert.equal(inserted.length,1);

  // Allow the delayed save to run, then check the saved profile.
  win.DiveAccount.onLocalChange(); await new Promise(resolve=>setTimeout(resolve,750));
  assert.equal(saved[0].user_id,'person-a'); assert.equal(saved[0].bookcase[0].title,'A book');
  console.log('Account test passed: restore, streak, check-in deduplication and saving.');
})().catch(error=>{console.error(error);process.exitCode=1});
