import test from 'node:test';import assert from 'node:assert/strict';import {validate,kampalaDate} from '../src/validation.js';
const now=new Date('2026-12-10T22:00:00Z');const valid={kind:'appointment',name:'Test Example',contactMethod:'phone',contact:'+256 700 000 000',service:'bone',preferredDate:'2026-12-11',message:'',consent:true,website:''};
test('Kampala date crosses midnight correctly',()=>assert.equal(kampalaDate(now),'2026-12-11'));
test('accepts valid appointment and drops honeypot',()=>{const result=validate(valid,now);assert.equal(result.data.service,'bone');assert.ok(!('website' in result.data));});
test('accepts general email enquiry',()=>assert.equal(validate({kind:'contact',name:'Test Example',contactMethod:'email',contact:'example@example.invalid',consent:true},now).data.kind,'contact'));
for(const [label,patch] of Object.entries({'past date':{preferredDate:'2026-12-10'},'impossible date':{preferredDate:'2027-02-30'},'unapproved service':{service:'surgery'},'invalid contact':{contact:'1234567abc'},'no consent':{consent:false},'honeypot':{website:'spam'},'unexpected field':{isAdmin:true},'oversized message':{message:'a'.repeat(501)},'invalid name':{name:'a'},'object injection':{contact:{$ne:null}}}))test(`rejects ${label}`,()=>assert.ok(validate({...valid,...patch},now).error));
test('rejects missing body',()=>assert.ok(validate(null).error));
