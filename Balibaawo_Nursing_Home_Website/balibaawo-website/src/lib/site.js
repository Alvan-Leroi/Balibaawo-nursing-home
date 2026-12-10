// MANAGEMENT CONTENT: replace nulls only after approval. Never use stock photos as staff portraits.
export const site = {
  name: 'Balibaawo Nursing Home', location: 'Gayaza, Uganda',
  logo: null, phone: null, whatsapp: null, email: null, streetAddress: null,
  hours: null, mapQuery: null, // approved Google Maps place ID or exact address; generic town map used until then
  history: null, mission: null, vision: null, careCommitment: null,
  team: [], // { name, role, qualifications, photo, alt }
  socials: [], // { label, url } official profiles only
  privacyContact: null, retentionDays: null,
};
const photo = (id, width) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
export const photos = {
  hero: { src: photo(6303645, 1200), alt: 'Illustrative photograph of a healthcare worker speaking with a patient' },
  massage: { src: photo(5793807, 900), alt: 'Illustrative photograph of hands providing massage' },
  bone: { src: photo(5214961, 900), alt: 'Illustrative photograph relating to bone care' },
};
export const services = [
  { id:'massage', title:'Massage therapy', icon:'hand', photo:photos.massage, description:'Explore massage therapy services and ask the team about availability, suitability and what to expect before your visit.' },
  { id:'bone', title:'Bone and fracture care', icon:'bone', photo:photos.bone, description:'Contact the facility about bone and fracture care, the scope of available services and the appropriate next steps for your needs.' },
];
export const faq = [
  ['Where is Balibaawo Nursing Home located?', 'The facility is in Gayaza, Uganda. The exact address and map pin are awaiting confirmation.'],
  ['What services can I enquire about?', 'Massage therapy and bone and fracture care. Please confirm specific procedures and suitability directly with the facility.'],
  ['Is an appointment request a confirmed booking?', 'No. A request is not a confirmed appointment. The facility must contact you to confirm availability.'],
  ['What are the opening hours?', 'Operating hours will be published after management confirms them.'],
  ['Can I use the website for urgent medical care?', 'No. This website is not an emergency service. If you need urgent medical attention, seek immediate help from an appropriate emergency healthcare provider.'],
];
export const routes = [
  {path:'/', label:'Home', title:'Balibaawo Nursing Home | Gayaza, Uganda', description:'Learn about Balibaawo Nursing Home in Gayaza, Uganda, including massage therapy and bone and fracture care.'},
  {path:'/about', label:'About Us', title:'About Us | Balibaawo Nursing Home', description:'Learn about Balibaawo Nursing Home in Gayaza, Uganda.'},
  {path:'/services', label:'Our Services', title:'Our Services | Balibaawo Nursing Home', description:'Explore massage therapy and bone and fracture care at Balibaawo Nursing Home.'},
  {path:'/team', label:'Our Team', title:'Our Team | Balibaawo Nursing Home', description:'Find information about the team at Balibaawo Nursing Home.'},
  {path:'/appointments', label:'Appointments', title:'Appointment Requests | Balibaawo Nursing Home', description:'Plan a visit and learn how to request an appointment in Gayaza, Uganda.'},
  {path:'/contact', label:'Contact Us', title:'Contact & Location | Balibaawo Nursing Home', description:'Find location and contact information for Balibaawo Nursing Home in Gayaza, Uganda.'},
  {path:'/privacy', label:'Privacy', title:'Privacy | Balibaawo Nursing Home', description:'Information about privacy and appointment enquiries.'},
];
export const directions = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery || site.location)}`;
export const whatsappUrl = () => site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g,'')}` : null;
