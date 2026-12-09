const status=document.querySelector('#loading');
const start=document.querySelector('#start');
start.disabled=true;start.textContent='Loading the city…';
const timer=setTimeout(()=>{status.textContent='Loading is taking longer than expected. Check your internet connection.';},15000);
try{await import('./game.js');clearTimeout(timer);start.disabled=false;start.textContent='Enter Palm Harbor';}
catch(error){clearTimeout(timer);console.error(error);status.textContent='The 3D engine could not load. Check your connection or content blocker, then retry.';start.disabled=false;start.textContent='Retry loading';start.onclick=()=>location.reload();}
