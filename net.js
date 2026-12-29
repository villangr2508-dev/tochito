/* Conexión directa entre dos teléfonos (WebRTC, con PeerJS).
   Un servicio público de PeerJS solo presenta a los jugadores; después los datos viajan entre ellos.
   Cada quien publica su estado completo y el otro usa siempre el más reciente. */
window.TochitoNet=(()=>{
  const PREFIX='tochito-5v5-',OPT=window.TOCHITO_PEER||{};
  function room(peer,name,isHost,hostId){
    const conns=new Map(),others=new Map(),subs=[];let mine={},list=[],q=0,tm=null,dead=false,dialing=false;
    const me=()=>({peer:peer.id,sameTab:true,presence:mine});
    const fire=()=>{if(dead)return;list=[me(),...others.values()].map(p=>({peer:p.peer,sameTab:!!p.sameTab,presence:p.presence}));subs.forEach(f=>f({peers:list}))};
    const push=()=>{tm=null;if(dead)return;const m={s:mine,q:++q};let busy=false;for(const c of conns.values()){if(!c.open)continue;if((c.dataChannel?.bufferedAmount||0)>16000){busy=true;continue}try{c.send(m)}catch{}}if(busy)plan()};
    const plan=()=>{if(!tm&&!dead)tm=setTimeout(push,33)};
    const drop=(id,c)=>{if(conns.get(id)===c){conns.delete(id);if(others.delete(id))fire()}};
    function add(c){
      const id=c.peer;conns.set(id,c);
      c.on('data',m=>{if(dead||conns.get(id)!==c||!m||typeof m!=='object'||!m.s||typeof m.s!=='object')return;
        const o=others.get(id);if(o&&o.c===c&&o.q>=m.q){o.at=Date.now();return}
        others.set(id,{peer:id,presence:m.s,q:+m.q||0,at:Date.now(),c});fire()});
      c.on('close',()=>drop(id,c));c.on('error',()=>drop(id,c));push();
    }
    const dial=()=>new Promise((ok,no)=>{
      dialing=true;const c=peer.connect(hostId,{serialization:'json',reliable:false}),t=setTimeout(()=>end(no,Error('tiempo')),12000);
      const bad=e=>{if(e?.type==='peer-unavailable')end(no,e)},end=(f,v)=>{clearTimeout(t);dialing=false;peer.off('error',bad);if(f===no)try{c.close()}catch{}f(v)};
      peer.on('error',bad);c.on('open',()=>{add(c);end(ok)});c.on('error',e=>end(no,e));
    });
    if(isHost)peer.on('connection',c=>c.on('open',()=>dead?c.close():add(c)));
    peer.on('disconnected',()=>{if(!dead)setTimeout(()=>{if(!dead&&!peer.destroyed&&peer.disconnected)try{peer.reconnect()}catch{}},1500)});
    // señal de vida cada segundo; tras 7 s de silencio se da por desconectado y se reintenta
    const beat=setInterval(()=>{if(dead)return;push();const n=Date.now();for(const[id,o]of others)if(n-o.at>7000){others.delete(id);const c=conns.get(id);conns.delete(id);try{c?.close()}catch{}fire()}
      if(!isHost&&!conns.size&&!dialing&&!peer.disconnected)dial().catch(()=>{})},1000);
    const bye=()=>{try{for(const c of conns.values())c.close()}catch{}};addEventListener('pagehide',bye);
    return{name,dial,
      async presence(p){mine={...mine,...p};for(const k in mine)if(mine[k]===null)delete mine[k];plan()},
      peers:()=>list,onPeers(f){subs.push(f);queueMicrotask(fire)},
      async leave(){dead=true;clearInterval(beat);removeEventListener('pagehide',bye);bye();setTimeout(()=>peer.destroy(),200)}};
  }
  const open=id=>new Promise((ok,no)=>{if(!window.Peer)return no(Error('sin PeerJS'));const p=id?new Peer(id,OPT):new Peer(OPT),t=setTimeout(()=>{p.destroy();no(Error('tiempo'))},12000);p.once('open',()=>{clearTimeout(t);ok(p)});p.on('error',e=>{if(!p.open){clearTimeout(t);p.destroy();no(e)}})});
  const lobby={peers:()=>[],onPeers(f){queueMicrotask(()=>f({peers:[]}))},async presence(){},
    async join(name,role){const id=PREFIX+name;if(role==='h')return room(await open(id),name,true);
      const p=await open(),r=room(p,name,false,id);try{await r.dial()}catch(e){r.leave();throw e}return r}};
  return{use:async n=>n==='room'?lobby:null};
})();
