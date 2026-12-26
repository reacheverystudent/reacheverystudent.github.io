// Lets the game install like an app and open without internet.
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
navigator.storage?.persist?.().catch(()=>{});
// On an iPhone or iPad, a home screen app has its own storage that isn't cleared when unused. Safari's can be.
(()=>{const u=navigator.userAgent,ios=/iP(hone|ad|od)/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1;if(!ios||navigator.standalone||self!==top)return;
  const p=document.createElement('p');p.id='addHome';p.style.cssText='font-size:14px;line-height:1.4;margin:10px 0 0';p.innerHTML='<b>On iPhone or iPad:</b> tap Share, then Add to Home Screen, and play from that icon. Your game is kept safest there. Already started here? Copy your save code first and load it in the icon.';
  const k=document.getElementById('titleBtns');k.after(p)})();
