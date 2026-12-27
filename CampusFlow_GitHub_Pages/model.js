// Week 8 logical model: USER, LOST_REPORT, FOUND_REPORT, CLAIM, CATEGORY, LOCATION.
export const categories0=['Electronics','Accessories','Stationery','Bags','Documents','Personal items'];
export const locations0=['FSKTM Main Lobby','Computer Lab','Lecture Hall','Student Lounge','Library','Cafeteria'];
export const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Kuala_Lumpur'});
export const DEMO_PASSWORD='Demo2026!';
export const PHOTO_LIMIT=512*1024;
const DEMO_HASH='dca83b66653fe863d15ee28b02cfbe058cc89505e3587988c7940f6c2362ce6c'; // replaced with SHA-256 below
export async function passwordHash(value){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');}
export function seed(){
 const users=[{id:'U001',name:'Demo Student',email:'student@example.invalid',role:'Student'},{id:'U002',name:'Demo Staff',email:'staff@example.invalid',role:'Staff'},{id:'U003',name:'Demo Administrator',email:'admin@example.invalid',role:'Administrator'}];
 users.forEach(u=>Object.assign(u,{passwordHash:DEMO_HASH,createdAt:'2026-12-01'}));
 const categories=categories0.map((name,i)=>({id:'C'+(i+1),name,description:''}));
 const locations=locations0.map((name,i)=>({id:'L'+(i+1),name,description:''}));
 const rows=[
 ['F001','Wireless earbuds','White earbuds in a charging case.','C1','L2','2026-12-15','Open','U002','Demo faculty counter','🎧'],
 ['F002','Blue water bottle','Blue insulated bottle with a silver cap.','C6','L4','2026-12-14','Open','U002','Demo faculty counter','🧴'],
 ['F003','Black pencil case','Black zippered pencil case with stationery.','C3','L3','2026-12-13','Open','U001','Demo faculty counter','✏️'],
 ['F004','Umbrella','Foldable navy umbrella.','C2','L1','2026-12-12','Claimed','U002','Demo faculty counter','☂️'],
 ['F005','USB flash drive','Silver USB drive with blue cap.','C1','L5','2026-12-10','Closed','U002','Demo faculty counter','💾'],
 ['L001','Canvas tote bag','Cream tote with a green stripe.','C4','L6','2026-12-15','Open','U001','','👜'],
 ['L002','Scientific calculator','Grey calculator in protective sleeve.','C1','L3','2026-12-14','Open','U001','','🧮'],
 ['L003','Notebook','A5 notebook with dark green cover.','C3','L2','2026-12-13','Open','U002','','📓'],
 ['L004','Keyring','Two keys and a blue tag.','C2','L1','2026-12-11','Closed','U002','','🔑']
 ];
 const reports=rows.map(([id,title,description,categoryId,locationId,date,status,ownerId,holding,icon])=>({id,title,description,categoryId,locationId,date,status,ownerId,holding,icon,photo:null,type:id[0]==='F'?'Found':'Lost'}));
 return {users,categories,locations,lostReports:reports.filter(r=>r.type==='Lost'),foundReports:reports.filter(r=>r.type==='Found'),claims:[
 {id:'CL001',foundId:'F002',claimantId:'U001',evidence:'Demo evidence: silver cap with a small fictional scratch underneath.',photo:null,status:'Pending',reviewerId:null,decision:null,submitted:'2026-12-15',handover:false},
 {id:'CL002',foundId:'F004',claimantId:'U001',evidence:'Demo evidence: green label inside handle.',photo:null,status:'Approved',reviewerId:'U003',decision:'Demo evidence verified.',submitted:'2026-12-13',handover:false},
 {id:'CL003',foundId:'F005',claimantId:'U001',evidence:'Demo evidence: blue cap and sample engraving.',photo:null,status:'Approved',reviewerId:'U003',decision:'Demo handover completed.',submitted:'2026-12-11',handover:true}
 ],activeUser:null};
}
export const allReports=s=>[...s.foundReports,...s.lostReports];
export const user=s=>s.users.find(u=>u.id===s.activeUser);
export const byId=(arr,id)=>arr.find(x=>x.id===id);
export const label=(arr,id)=>byId(arr,id)?.name||'Unknown';
const fail=m=>{throw new Error(m)};
const next=(arr,p)=>p+String(Math.max(0,...arr.map(r=>Number(r.id.slice(p.length))||0))+1).padStart(3,'0');
const valid=(v,min=1,max=500)=>typeof v==='string'&&v.trim().length>=min&&v.trim().length<=max;
export async function registerDemo(s,{name,email,password,role}){
 const addr=String(email||'').trim().toLowerCase();
 if(!['Student','Staff'].includes(role)||!/^Demo [A-Za-z0-9 _-]{1,40}$/.test(name||'')||! /^[a-z0-9._+-]+@example\.invalid$/.test(addr)||!valid(password,8,64))fail('Use a fictional name beginning with Demo, an @example.invalid email and a demo password of 8–64 characters.');
 if(s.users.some(u=>u.email.toLowerCase()===addr))fail('This demo email is already registered.');
 const id=next(s.users,'U');s.users.push({id,name:name.trim(),email:addr,role,passwordHash:await passwordHash(password),createdAt:today()});return id;
}
export async function login(s,email,password){
 if(email===null){s.activeUser=null;return;}
 const u=s.users.find(u=>u.email.toLowerCase()===String(email||'').trim().toLowerCase());
 if(!u||await passwordHash(String(password||''))!==u.passwordHash)fail('Incorrect demo email or password.');
 s.activeUser=u.id;
}
export function updateProfile(s,name){
 const account=requireUser(s);
 if(!/^Demo [A-Za-z0-9 _-]{1,40}$/.test(name||''))fail('Use a fictional name beginning with Demo (maximum 45 characters).');
 account.name=name.trim();return account.id;
}
export function requireUser(s){if(!user(s))fail('Please sign in to view reports.');return user(s);}
export function getReport(s,id){requireUser(s);const r=byId(allReports(s),id);if(!r||r.hidden&&user(s).role!=='Administrator'&&r.ownerId!==user(s).id)fail('Report not available.');return r;}
export function getClaim(s,id){const u=requireUser(s);const c=byId(s.claims,id);if(!c||u.role!=='Administrator'&&u.id!==c.claimantId)fail('You do not have permission to view this claim.');return c;}
export function photoType(bytes){
 if(bytes.length>=8&&[137,80,78,71,13,10,26,10].every((b,i)=>bytes[i]===b))return 'image/png';
 if(bytes.length>=3&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return 'image/jpeg';
 if(bytes.length>=12&&String.fromCharCode(...bytes.slice(0,4))==='RIFF'&&String.fromCharCode(...bytes.slice(8,12))==='WEBP')return 'image/webp';
 return '';
}
export function validatePhoto(bytes,mime){if(!bytes||!bytes.length||bytes.length>PHOTO_LIMIT)fail('Photo must be 512 KB or smaller.');const type=photoType(bytes);if(!type||type!==mime)fail('Only valid PNG, JPEG or WebP images are supported.');return type;}
export function validPhotoData(v){if(!v)return true;try{const match=v.match(/^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/);if(!match)return false;return !!validatePhoto(Uint8Array.from(atob(match[2]),c=>c.charCodeAt(0)),match[1]);}catch{return false;}}
export function saveReport(s,input,id){
 const u=user(s);if(!u||u.role==='Administrator')fail('Sign in as a student or staff account.');
 const {title,description,categoryId,locationId,date,holding,type,photo}=input;
 if(!['Lost','Found'].includes(type)||!valid(title,3,80)||!valid(description,5,500)||!byId(s.categories,categoryId)||!byId(s.locations,locationId)||!/^\d{4}-\d{2}-\d{2}$/.test(date)||isNaN(Date.parse(date))||new Date(date+'T00:00:00Z').toISOString().slice(0,10)!==date||date>today()||(type==='Found'&&!valid(holding,3,120)))fail('Complete all required fields with valid fictional details and a non-future date.');
 if(!validPhotoData(photo))fail('Invalid photo. Please use a valid PNG, JPEG or WebP under 512 KB.');
 const arr=type==='Found'?s.foundReports:s.lostReports;
 if(id){const r=byId(arr,id);if(!r||r.ownerId!==u.id||r.status!=='Open')fail('Only your open reports can be edited.');Object.assign(r,{title:title.trim(),description:description.trim(),categoryId,locationId,date,holding:type==='Found'?holding.trim():'',photo:photo||null});return id;}
 const newid=next(arr,type==='Found'?'F':'L');
 arr.push({id:newid,type,title:title.trim(),description:description.trim(),categoryId,locationId,date,holding:type==='Found'?holding.trim():'',photo:photo||null,ownerId:u.id,status:'Open',icon:null});return newid;
}
export function claim(s,foundId,evidence,photo){
 const u=user(s),r=byId(s.foundReports,foundId);
 if(!u||u.role==='Administrator')fail('Sign in as a student or staff account.');
 if(!r||r.hidden||r.status!=='Open'||r.ownerId===u.id)fail('This found item cannot be claimed.');
 if(!validPhotoData(photo))fail('Invalid evidence image.');
 if(!valid(evidence,10,500))fail('Provide at least 10 characters of fictional ownership evidence.');
 if(s.claims.some(c=>c.foundId===foundId&&c.claimantId===u.id&&['Pending','Approved'].includes(c.status)))fail('You already have an active claim for this item.');
 const id=next(s.claims,'CL');s.claims.push({id,foundId,claimantId:u.id,evidence:evidence.trim(),photo:photo||null,status:'Pending',reviewerId:null,decision:null,submitted:today(),handover:false,ownerConfirmed:false});return id;
}
function admin(s){if(user(s)?.role!=='Administrator')fail('Administrator access required.');}
export function review(s,id,status,decision){
 admin(s);const c=byId(s.claims,id),r=c&&byId(s.foundReports,c.foundId);
 if(!c||c.status!=='Pending'||!r||r.status!=='Open')fail('Only pending claims for open items can be reviewed.');
 if(!['Approved','Rejected'].includes(status)||!valid(decision,3,500))fail('Record a decision reason.');
 Object.assign(c,{status,reviewerId:s.activeUser,decision:decision.trim()});
 if(status==='Approved'){r.status='Claimed';for(const other of s.claims.filter(x=>x.foundId===r.id&&x.status==='Pending'))Object.assign(other,{status:'Rejected',reviewerId:s.activeUser,decision:'Another claim was approved for this item.'});}
}
export function confirmOwner(s,id){const u=requireUser(s),c=byId(s.claims,id),r=c&&byId(s.foundReports,c.foundId);if(!c||c.status!=='Approved'||c.handover||r?.ownerId!==u.id)fail('Only the listing owner may confirm item readiness.');c.ownerConfirmed=true;}
export function handover(s,id){admin(s);const c=byId(s.claims,id),r=c&&byId(s.foundReports,c.foundId);if(!c||c.status!=='Approved'||c.handover||r?.status!=='Claimed')fail('Only an approved claim awaiting handover can be completed.');if(!c.ownerConfirmed)fail('Listing owner confirmation is required before final handover.');c.handover=true;r.status='Closed';}
export function closeReport(s,id){const u=user(s),r=byId(allReports(s),id);if(!u||!r||(u.role!=='Administrator'&&u.id!==r.ownerId)||r.status!=='Open')fail('Only an authorised user can close an open report.');if(s.claims.some(c=>c.foundId===id&&c.status==='Pending'))fail('Resolve pending claims before closing this report.');r.status='Closed';}
export function addReference(s,list,name,description){admin(s);if(!['categories','locations'].includes(list)||!valid(name,2,80)||s[list].some(x=>x.name.toLowerCase()===name.trim().toLowerCase()))fail('Enter a unique name.');s[list].push({id:next(s[list],list==='categories'?'C':'L'),name:name.trim(),description:description.trim()});}
export function deleteReference(s,list,id){admin(s);if(!['categories','locations'].includes(list)||!byId(s[list],id))fail('Reference not found.');const key=list==='categories'?'categoryId':'locationId';if(allReports(s).some(r=>r[key]===id))fail('Cannot delete a reference used by an existing report.');s[list]=s[list].filter(x=>x.id!==id);}
export function moderate(s,id){admin(s);const r=byId(allReports(s),id);if(!r)fail('Report not found.');if(r.status==='Claimed'||s.claims.some(c=>c.foundId===id&&c.status==='Pending'))fail('Resolve active claims before moderating this report.');r.status='Closed';r.hidden=true;}
export function filterReports(s,{type='',q='',category='',location='',status='',from='',to='',date=''}={}){requireUser(s);return allReports(s).filter(r=>!r.hidden&&(!type||r.type===type)&&(!q||[r.title,r.description,r.id].join(' ').toLowerCase().includes(q.trim().toLowerCase()))&&(!category||r.categoryId===category)&&(!location||r.locationId===location)&&(!status||r.status===status)&&(!date||r.date===date)&&(!from||r.date>=from)&&(!to||r.date<=to)).sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));}
export function notifications(s){const u=requireUser(s);if(u.role==='Administrator')return s.claims.filter(c=>c.status==='Pending').map(c=>({title:'Claim awaiting review',detail:c.id+' for '+byId(s.foundReports,c.foundId)?.title,status:c.status}));return s.claims.filter(c=>c.claimantId===u.id).map(c=>({title:c.id+' · '+(c.handover?'Handover complete':c.status),detail:byId(s.foundReports,c.foundId)?.title+(c.decision?' — '+c.decision:''),status:c.status})).concat(s.claims.filter(c=>byId(s.foundReports,c.foundId)?.ownerId===u.id&&c.status==='Approved'&&!c.handover).map(c=>({title:'Item ready for handover confirmation',detail:byId(s.foundReports,c.foundId)?.title,status:'Claimed'})));}
