// Staff-only local CLI. No public read endpoint. Use separate least-privilege DB credentials.
import {connectDb,closeDb} from './db.js';
const [action,reference]=process.argv.slice(2);
try{const c=await connectDb();if(action==='list'){const rows=await c.find({status:'new',expiresAt:{$gt:new Date()}},{projection:{_id:0,reference:1,kind:1,createdAt:1}}).sort({createdAt:1}).limit(50).toArray();console.table(rows);}
else if(action==='view'&&/^[0-9a-f-]{36}$/i.test(reference||'')){const row=await c.findOne({reference,expiresAt:{$gt:new Date()}},{projection:{_id:0}});console.log(row?JSON.stringify(row,null,2):'No matching request.');}
else if(action==='close'&&/^[0-9a-f-]{36}$/i.test(reference||'')){const result=await c.updateOne({reference,expiresAt:{$gt:new Date()}},{$set:{status:'closed',closedAt:new Date()}});console.log(result.matchedCount?'Marked closed.':'No matching request.');}
else {console.log('Usage: npm run review -- list | view <reference> | close <reference>');process.exitCode=1;}}catch{console.error('Staff review failed. Check authorised connection and configuration.');process.exitCode=1;}finally{await closeDb();}
