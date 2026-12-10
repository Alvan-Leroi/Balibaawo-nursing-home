const clean=(v)=>typeof v==='string'?v.trim():'';
export function kampalaDate(now=new Date()){return new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Kampala',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);}
export function validate(body,now=new Date()){
 if(!body||typeof body!=='object'||Array.isArray(body))return {error:'Invalid request.'};
 const allowed=new Set(['kind','name','contactMethod','contact','service','preferredDate','message','consent','website']);
 if(Object.keys(body).some(k=>!allowed.has(k)))return {error:'Unexpected request fields.'};
 if(Object.hasOwn(body,'website')&&body.website!=='')return {error:'Unable to accept request.'};
 const {kind,contactMethod,consent}=body;const name=clean(body.name),contact=clean(body.contact),message=clean(body.message);
 if(!['appointment','contact'].includes(kind))return {error:'Select a valid enquiry type.'};
 if(name.length<2||name.length>100||/[\x00-\x1f\x7f]/.test(name))return {error:'Enter a valid name.'};
 if(contactMethod==='phone'){if(!/^\+?[\d ()-]{7,30}$/.test(contact)||contact.replace(/\D/g,'').length<7||contact.replace(/\D/g,'').length>15)return {error:'Enter a valid telephone number.'};}
 else if(contactMethod==='email'){if(contact.length>254||!/^\S+@[^\s@]+\.[^\s@]+$/.test(contact)||contact.split('@').length!==2)return {error:'Enter a valid email address.'};}
 else return {error:'Choose a contact method.'};
 if(body.message!==undefined&&typeof body.message!=='string'||message.length>500||/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(message))return {error:'Enter a message of up to 500 characters.'};
 if(consent!==true)return {error:'Consent is required.'};
 const data={kind,name,contactMethod,contact,message,consent:true};
 if(kind==='appointment'){
  const service=clean(body.service),preferredDate=clean(body.preferredDate);
  if(!['massage','bone','general'].includes(service))return {error:'Choose a valid service.'};
  const date=new Date(`${preferredDate}T00:00:00Z`);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)||!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==preferredDate||preferredDate<kampalaDate(now))return {error:'Choose a valid date today or later.'};
  data.service=service;data.preferredDate=preferredDate;
 } else if(body.service!==undefined||body.preferredDate!==undefined)return {error:'Unexpected appointment fields.'};
 return {data};
}
