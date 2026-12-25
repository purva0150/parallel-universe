import express from 'express';
import cors from 'cors';
import {createServer} from 'node:http';
import {Server} from 'socket.io';
const app=express();app.use(cors({origin:true}));app.get('/health',(_,res)=>res.json({ok:true,game:'parallel-universe'}));
const http=createServer(app);const io=new Server(http,{cors:{origin:true,methods:['GET','POST']}});
const rooms=new Map();
function publicRoom(r){return {players:[...r.players.values()].map(p=>({name:p.name,role:p.role})),started:r.started,switches:r.switches,doorOpen:r.doorOpen,sequenceIndex:r.sequenceIndex||0}}
function update(code){const r=rooms.get(code);if(r)io.to(code).emit('room-update',publicRoom(r))}
function reply(cb,data){if(typeof cb==='function')cb(data)}
io.on('connection',socket=>{
 socket.on('create-room',({code,name},cb)=>{if(rooms.has(code))return reply(cb,{ok:false,error:'That room code is already in use. Try again.'});const r={players:new Map(),started:false,switches:{},doorOpen:false,sequenceIndex:0};rooms.set(code,r);const player={id:socket.id,name:String(name||'PLAYER').slice(0,16),role:'sun'};r.players.set(socket.id,player);socket.join(code);socket.data.room=code;socket.data.role='sun';reply(cb,{ok:true,code,role:'sun',started:false});update(code)});
 socket.on('join-room',({code,name},cb)=>{const r=rooms.get(code);if(!r)return reply(cb,{ok:false,error:'Room not found. Check the code.'});if(r.players.size>=2)return reply(cb,{ok:false,error:'This world already has two players.'});const player={id:socket.id,name:String(name||'PLAYER').slice(0,16),role:'ash'};r.players.set(socket.id,player);socket.join(code);socket.data.room=code;socket.data.role='ash';reply(cb,{ok:true,code,role:'ash',started:r.started});update(code)});
 socket.on('start-game',({code})=>{const r=rooms.get(code);if(!r||r.players.size!==2)return; r.started=true;update(code)});
 socket.on('chat-message',({code,name,role,text})=>{const r=rooms.get(code);if(!r||!r.players.has(socket.id)||typeof text!=='string')return;io.to(code).emit('chat',{name:String(name).slice(0,16),role,text:text.slice(0,180)})});
 socket.on('toggle-switch',({code,id})=>{const r=rooms.get(code);if(!r||!r.started||socket.data.role!=='sun'||!r.players.has(socket.id)||![0,1,2].includes(Number(id))||r.doorOpen)return;const expected=[0,1,2][r.sequenceIndex||0];if(Number(id)!==expected){r.switches={};r.sequenceIndex=0;r.doorOpen=false;io.to(code).emit('world-event',{switches:r.switches,doorOpen:false,sequenceIndex:0,message:'Wrong relay. The sequence reset — compare your clues and try again.'});update(code);return;}r.switches[id]=true;r.sequenceIndex=(r.sequenceIndex||0)+1;r.doorOpen=r.sequenceIndex===3;io.to(code).emit('world-event',{switches:r.switches,doorOpen:r.doorOpen,sequenceIndex:r.sequenceIndex,message:r.doorOpen?'All three relays are aligned. The gate opens.':'Correct signal. The next relay is ready.'});update(code)});
 socket.on('leave-room',({code})=>leave(socket,code));socket.on('disconnect',()=>leave(socket,socket.data.room));
});
function leave(socket,code){if(!code)return;const r=rooms.get(code);if(!r)return;r.players.delete(socket.id);socket.leave(code);if(!r.players.size)rooms.delete(code);else{r.started=false;update(code)}socket.data.room=null}
const port=process.env.PORT||3001;http.listen(port,'0.0.0.0',()=>console.log(`Parallel server listening on ${port}`));
