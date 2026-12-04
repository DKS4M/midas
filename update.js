(()=>{
 if(!('serviceWorker' in navigator)||location.protocol==='file:')return;
 const sw=navigator.serviceWorker;let reg,checking=false,requested=false;
 const box=document.createElement('article');box.hidden=true;box.setAttribute('role','status');box.innerHTML='<strong>Nova versão disponível</strong><p id="update-status">Salve seus formulários antes de atualizar.</p><button type="button" class="primary" id="update-apply">Atualizar agora</button>';document.querySelector('main').prepend(box);
 const msg=box.querySelector('p'),button=box.querySelector('button');
 const safe=()=>!dirty&&!busy&&!conflict&&!authBusy;
 function offer(){if(reg?.waiting){box.hidden=false;button.disabled=false;}}
 async function check(){if(!reg||checking||!navigator.onLine)return;checking=true;try{await reg.update();offer();}catch{}finally{checking=false;}}
 button.onclick=()=>{if(!reg?.waiting)return;if(!safe()){msg.textContent='Conclua a sincronização ou resolva o conflito antes de atualizar.';return;}if(!confirm('Atualizar o MIDAS? Textos ainda não enviados nos formulários serão descartados.'))return;requested=true;button.disabled=true;document.querySelector('main').inert=true;reg.waiting.postMessage({type:'MIDAS_ACTIVATE'});setTimeout(()=>{if(requested){requested=false;document.querySelector('main').inert=false;button.disabled=false;msg.textContent='Atualização não confirmada. Tente novamente.';}},15000);};
 sw.addEventListener('controllerchange',()=>{if(requested&&safe()){requested=false;location.reload();}else if(requested){requested=false;document.querySelector('main').inert=false;button.disabled=false;msg.textContent='Atualização instalada. Sincronize antes de recarregar.';button.onclick=()=>{if(safe()&&confirm('Recarregar o MIDAS?'))location.reload();};}});
 sw.register('./sw.js',{updateViaCache:'none'}).then(r=>{reg=r;offer();r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed')offer();});});check();}).catch(()=>{document.getElementById('installhelp').textContent='Não foi possível ativar o modo offline.';});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check();});window.addEventListener('pageshow',check);window.addEventListener('online',check);setInterval(()=>{if(document.visibilityState==='visible')check();},60000);
})();
