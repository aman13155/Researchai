import {route} from '../lib/research.mjs';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','application/json; charset=utf-8');
 if(req.method!=='POST')return res.status(405).json({error:'POST required'});
 if(req.headers.origin){try{if(new URL(req.headers.origin).host!==req.headers.host)return res.status(403).json({error:'Origin not allowed'});}catch{return res.status(403).json({error:'Origin not allowed'});}}
 try{const b=typeof req.body==='string'?JSON.parse(req.body):req.body;if(!b||JSON.stringify(b).length>8000)return res.status(400).json({error:'Invalid or oversized request'});const result=await route(b.action,b.args);return res.status(200).json(result);}catch(e){return res.status(502).json({error:e.message||'Research database unavailable'});}
}
