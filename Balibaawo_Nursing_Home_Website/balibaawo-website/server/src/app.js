import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import {rateLimit} from 'express-rate-limit';
import {randomUUID} from 'node:crypto';
import {validate} from './validation.js';
export function createApp({collection,enabled=false,retentionDays,origins=[],trustProxy=0}={}){
 const app=express();app.disable('x-powered-by');if(trustProxy>0)app.set('trust proxy',trustProxy);
 app.use(helmet());app.use('/api',(req,res,next)=>{res.set('Cache-Control','no-store');next();});
 app.use('/api',cors({origin:(origin,cb)=>cb(null,!origin||origins.includes(origin)),methods:['GET','POST','OPTIONS'],allowedHeaders:['Content-Type'],maxAge:600}));
 app.get('/api/health',(req,res)=>res.json({status:'ok',enquiriesEnabled:!!(enabled&&collection)}));
 const limiter=rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:'draft-7',legacyHeaders:false,message:{message:'Too many requests. Please try again later.'}});
 app.post('/api/enquiries',limiter,(req,res,next)=>{if(!enabled||!collection)return res.status(503).json({message:'Online requests are not currently available.'});if(!req.get('origin')||!origins.includes(req.get('origin')))return res.status(403).json({message:'Request origin not allowed.'});if(!req.is('application/json'))return res.status(415).json({message:'JSON is required.'});next();},express.json({limit:'8kb',strict:true}),async(req,res)=>{
  const result=validate(req.body);if(result.error)return res.status(400).json({message:result.error});
  const createdAt=new Date(),reference=randomUUID();
  try{await collection.insertOne({...result.data,reference,status:'new',createdAt,expiresAt:new Date(createdAt.getTime()+retentionDays*86400000)});return res.status(201).json({reference});}catch{console.error('Enquiry persistence failed');return res.status(503).json({message:'Receipt could not be verified. Please contact the facility before retrying.'});}
 });
 app.use((req,res)=>res.status(404).json({message:'Not found.'}));
 app.use((err,req,res,next)=>{if(res.headersSent)return next(err);const status=err.type==='entity.too.large'?413:err.type==='entity.parse.failed'?400:500;return res.status(status).json({message:status===413?'Request too large.':status===400?'Invalid JSON.':'Unable to process request.'});});
 return app;
}
