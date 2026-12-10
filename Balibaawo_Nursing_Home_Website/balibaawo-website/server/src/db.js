import {MongoClient} from 'mongodb';
let client,collection;
export async function connectDb(){if(collection)return collection;const uri=process.env.MONGODB_URI;if(!uri)throw new Error('Missing database configuration.');if(process.env.NODE_ENV==='production'&&(!/^mongodb\+srv:\/\//.test(uri)||/tls=false|ssl=false|tlsInsecure=true|tlsAllowInvalid/i.test(uri)))throw new Error('Production requires secure MongoDB Atlas SRV configuration.');client=new MongoClient(uri,{serverSelectionTimeoutMS:5000});await client.connect();collection=client.db(process.env.MONGODB_DB||'balibaawo').collection('enquiries');return collection;}
export async function prepareDb(){const c=await connectDb();await c.createIndex({expiresAt:1},{expireAfterSeconds:0});await c.createIndex({reference:1},{unique:true});return c;}
export async function closeDb(){await client?.close();client=undefined;collection=undefined;}
