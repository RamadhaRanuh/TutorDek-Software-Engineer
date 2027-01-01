// PROTOTYPE check: clicks every path of every variant in real Chromium, phone and desktop. Run: node check.cjs [A|B|C]
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),{pathToFileURL}=require('url');
const root=path.join(__dirname,'..'),base=pathToFileURL(root).href+'/',out=path.join(__dirname,'shots');fs.mkdirSync(out,{recursive:true});
const only=process.argv[2];let n=0,bad=[];
const DEV={p:{width:360,height:800},d:{width:1366,height:768}};
(async()=>{const br=await chromium.launch();
const make=async(d,tag)=>{const p=await br.newPage({viewport:DEV[d],hasTouch:d==='p'});p.tag=tag+d;p.setDefaultTimeout(5000);
 p.on('console',m=>['error','warning'].includes(m.type())&&bad.push(`${p.tag} console: ${m.text()}`));p.on('pageerror',e=>bad.push(`${p.tag} pageerror: ${e.message}`));p.on('requestfailed',r=>r.failure().errorText!=='net::ERR_ABORTED'&&bad.push(`${p.tag} failed: ${r.url()}`));return p};
// after every step: no sideways overflow, no clipped control, nothing tappable smaller than 40px, no text spilling out of its box
const ok=(c,m)=>{n++;if(!c){bad.push(m);console.log('  FAIL',m)}};
const look=async(p,f,name,shot=true)=>{await p.waitForTimeout(120);const r=await f.evaluate(()=>{const de=document.documentElement,W=de.clientWidth,o=[];
 if(de.scrollWidth>W)o.push(`page ${de.scrollWidth}>${W}`);const dg=document.querySelector('dialog[open]');if(dg&&dg.scrollWidth>dg.clientWidth)o.push(`sheet ${dg.scrollWidth}>${dg.clientWidth}`);
 for(const e of (dg||document).querySelectorAll('a,button,input,textarea,h1,h2,h3,p,small,b,label,li')){const q=e.getBoundingClientRect();if(!q.width||!q.height||getComputedStyle(e).visibility==='hidden')continue;if(e.closest('.sc,#toast'))continue;
  if(q.right>W+1||q.left<-1)o.push(`offscreen ${e.tagName} "${e.textContent.slice(0,30)}"`);if(e.scrollWidth>e.clientWidth+2&&e.clientWidth&&getComputedStyle(e).display!=='inline'&&!/INPUT|TEXTAREA/.test(e.tagName)&&!e.querySelector('.ph'))o.push(`spill ${e.tagName}.${e.className} "${e.textContent.slice(0,30)}"`);
  if(e.tagName==='BUTTON'&&q.height<40)o.push(`small button "${e.textContent.slice(0,20)}" ${q.height}`)}for(const t of (()=>{const w=document.createTreeWalker(dg||document.querySelector('#app'),4),a=[];while(w.nextNode())a.push(w.currentNode);return a})()){const e=t.parentElement;if(!e.getClientRects().length||e.closest('textarea,script,.sc'))continue;for(const m of t.data.matchAll(/[A-Za-z.,?]{3,}/g)){const g=document.createRange();g.setStart(t,m.index);g.setEnd(t,m.index+m[0].length);if(new Set([...g.getClientRects()].map(r=>Math.round(r.top))).size>1)o.push(`broken word "${m[0]}"`)}}return o});
 ok(!r.length,`${p.tag} ${name}: ${r.join(' | ')}`);if(shot)await p.screenshot({path:path.join(out,`${p.tag}-${name}.png`)})};
const full=async(p,name)=>p.screenshot({path:path.join(out,`${p.tag}-${name}-full.png`),fullPage:true});
const has=async(f,t,m)=>ok(await f.getByText(t).filter({visible:true}).first().waitFor({timeout:1500}).then(()=>true,()=>false),`${m}: missing "${t}"`);
const vis=(f,s)=>f.locator(s).filter({visible:true}).first();
for(const v of ['A','B','C'].filter(x=>!only||x===only))for(const d of ['p','d']){console.log(v,d);const L=v.toLowerCase();let p=await make(d,v);const u=(k,h='sesi',x='')=>base+`${L}.html?kasus=${k}${x}#/${h}`;
 const go=async(k,h,x)=>{await p.goto('about:blank');await p.goto(u(k,h,x));await p.evaluate(()=>document.fonts.ready)};
 const room=async w=>p.evaluate(w=>postMessage({waktu:w},'*'),w);
 const tab=async t=>{if(v==='B')await vis(p,`[data-tab=${t}]`).click()};
 const chatIn=async()=>{if(v==='B')await tab('chat');if(v==='C'&&d==='p')await vis(p,'[data-sb=chat]').click()};
 const infoIn=async()=>{if(v==='B')await tab('sesi');if(v==='C'&&d==='p')await vis(p,'[data-sb=info]').click()};
 const shut=async()=>{if(await p.locator('#sh[open]').count())await p.locator('#sh .x').click()};
 // overview states
 for(const k of ['kosong','tunda','besok','jalan','selesai','campur','contoh','tamu','batal']){await go(k);await look(p,p,'ov-'+k);if(['campur','kosong','contoh'].includes(k))await full(p,'ov-'+k)}
 // empty: both ways out
 await go('kosong');await vis(p,'#app .cta').click();await p.waitForURL(/prototype-find-tutor/);await look(p,p,'x-cari',false);await p.goBack();await p.waitForURL(/prototype-sesi-saya/);await has(p,/Pilihkan untukku/,p.tag+' back to empty');
 await p.getByText('Pilihkan untukku').click();await p.waitForURL(/prototype-booking/);await p.goBack();
 // guest, sign-in, sample learner
 await go('tamu');await vis(p,'#app .cta').click();await look(p,p,'masuk');await full(p,'masuk');await p.locator('[data-contoh]').click();await has(p,/Kamu lagi pakai data contoh/,p.tag);await has(p,/Fungsi kuadrat/,p.tag);ok((await p.evaluate(()=>D.L.length))===2,p.tag+' sample has 2 sessions');
 await go('tamu','masuk');await p.locator('[data-masuk] button').click();await has(p,/Cari tutor|kosong besok/,p.tag+' sign in');
 // overview to room, back, reload-safe unknown id
 await go('besok');await vis(p,'#app a[href="#/sesi/k7f2"]').click();await p.waitForFunction(()=>location.hash==='#/sesi/k7f2');await look(p,p,'rm-akan');await full(p,'rm-akan');await p.goBack();await p.waitForFunction(()=>location.hash==='#/sesi');ok(await p.evaluate(()=>document.body.classList.contains('ov')),p.tag+' back to overview');
 if(d==='p'){await p.goForward();await p.locator('header .back').click();await p.waitForFunction(()=>location.hash==='#/sesi')}
 await go('besok','sesi/zzz');await has(p,/nggak ketemu/,p.tag);await look(p,p,'nf',false);
 // before: booking note visible, chat works, notes stay
 await go('besok','sesi/k7f2');await (v==='A'?chatIn:infoIn)();await has(p,/grafiknya bisa kebalik/,p.tag+' booking note');await look(p,p,'rm-info');await shut();
 await chatIn();await vis(p,'[data-chat] input').fill('Kak, aku bawa soal dari sekolah ya <b>');await p.keyboard.press('Enter');await has(p,/bawa soal dari sekolah/,p.tag+' chat');await has(p,/nggak bisa balas/,p.tag);ok(await p.evaluate(()=>document.activeElement.matches('[data-chat] input')),p.tag+' chat keeps focus');await look(p,p,'rm-chat');await shut();
 await tab('catatan');await vis(p,'[data-cat]').fill('a > 0 kebuka ke atas\n'.repeat(4));await has(p,/Tersimpan/,p.tag);
 // early look, board, leave
 await infoIn();await vis(p,'[data-intip]').click();await has(p,/Simulasi/,p.tag+' honest video');await has(p,/lihat-lihat/,p.tag+' early').catch(()=>{});await look(p,p,'rm-intip');await full(p,'rm-intip');
 const board=async()=>{if(v==='B')await tab('papan');if(v==='C')await p.locator('[data-alat=gambar]').click();const c=vis(p,'canvas');await c.scrollIntoViewIfNeeded();const b=await c.boundingBox();ok(b.height>150,`${p.tag} board height ${b.height}`);await p.locator('[data-warna="1"]').click();await p.mouse.move(b.x+40,b.y+40);await p.mouse.down();for(let i=1;i<=20;i++)await p.mouse.move(b.x+40+i*10,b.y+40+Math.pow(i-10,2));await p.mouse.up();
  const ink=()=>p.evaluate(()=>{const c=[...document.querySelectorAll('canvas')].find(c=>c.clientWidth);return c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(x=>x)});ok(await ink(),p.tag+' drew');await look(p,p,'rm-papan');
  await p.locator('[data-bersih]').click();ok(!await ink(),p.tag+' cleared');await p.locator('[data-urung]').click();ok(await ink(),p.tag+' clear undone');await p.locator('[data-urung]').click();ok(!await ink(),p.tag+' stroke undone');await p.locator('[data-urung]').click()};
 if(v!=='A')await board();else ok(!await p.locator('canvas').count(),'A has no board');
 await infoIn();await look(p,p,'rm-intip-info');await vis(p,'[data-keluar]').click();await infoIn();ok(await vis(p,'[data-intip]').isVisible(),p.tag+' left early look');await shut();
 await tab('catatan');ok((await p.evaluate(()=>D.L[0].catatan)).startsWith('a > 0'),p.tag+' notes kept');
 // board switched off
 if(v!=='A'){await go('besok','sesi/k7f2','&papan=0');ok(!await p.locator('[data-tab=papan],[data-alat]').count(),p.tag+' board off');await look(p,p,'rm-tanpa-papan');await room('jalan');await p.waitForTimeout(100);await look(p,p,'rm-jalan-tanpa-papan')}
 // clock: before, during, after
 await go('besok','sesi/k7f2');await room('jalan');await has(p,/Simulasi/,p.tag);await look(p,p,'rm-jalan');await full(p,'rm-jalan');await infoIn();ok(!await p.locator('[data-batal]').filter({visible:true}).count(),p.tag+' no cancel while running');await vis(p,'a.lnk[href="#/sesi"]').click();await p.waitForFunction(()=>location.hash==='#/sesi');await has(p,/Masuk ruang sesi|Lagi jalan|Sekarang/,p.tag);await look(p,p,'ov-keluar',false);
 await p.evaluate(()=>location.hash='#/sesi/k7f2');await room('selesai');await p.waitForTimeout(100);await look(p,p,'rm-selesai0',false);
 // in person
 await go('tatap','sesi/k7f2');await infoIn();await has(p,/Jl. Melati/,p.tag+' address');ok(!await p.locator('[data-intip]').filter({visible:true}).count(),p.tag+' no video preview in person');ok(!p.url().includes('Melati'),'address in url');await look(p,p,'rm-tatap');await shut();await room('jalan');await p.waitForTimeout(100);await look(p,p,'rm-tatap-jalan');ok(!await p.getByText(/nggak ada panggilan/).filter({visible:true}).count(),p.tag+' no video in person');
 // cancel: back out three ways, then do it
 await go('besok','sesi/k7f2');for(const how of ['[data-x].mid','.x','esc']){await infoIn();await vis(p,'[data-batal]').click();await has(p,/Batalkan sesi ini\?/,p.tag);if(how==='esc'){await look(p,p,'sh-batal');await p.keyboard.press('Escape')}else await p.locator('#sh '+how).click();ok(await p.evaluate(()=>D.L[0].fase==='akan'&&!document.querySelector('#sh').open),`${p.tag} backed out ${how}`)}
 await infoIn();await vis(p,'[data-batal]').click();await p.locator('[data-ya]').click();await has(p,/Sesi ini batal/,p.tag);await look(p,p,'rm-batal');await full(p,'rm-batal');await chatIn();await has(p,/chat ini ditutup/,p.tag);await shut();await infoIn();await vis(p,'a[href*="prototype-booking"]').click();await p.waitForURL(/prototype-booking/);await has(p,/Lanjut bayar/,p.tag+' rebook');await p.goBack();await has(p,/Sesi ini batal/,p.tag+' state kept after back');
 await p.evaluate(()=>location.hash='#/sesi');await p.waitForTimeout(100);await look(p,p,'ov-dibatalin');
 // review: errors, then once
 await go('selesai','sesi/b3m9');await look(p,p,'rm-selesai');await full(p,'rm-selesai');if(v==='B')await vis(p,'[data-ulas]').click();else await vis(p,'#app [data-btg="4"]').click();if(v==='B')await p.locator('[data-kirim]').click(),await has(p,/Pilih bintangnya/,p.tag);await p.locator('#sh [data-btg="4"]').click();await p.locator('[data-kirim]').click();await has(p,/minimal 5 huruf/,p.tag);await look(p,p,'sh-ulas');await p.locator('[data-ul]').fill('Contohnya pakai rute ojek, langsung kebayang.');await p.locator('[data-kirim]').click();await has(p,/sudah tampil di profil/,p.tag);ok(!await p.locator('#app [data-ulas]').filter({visible:true}).count(),p.tag+' one review only');await p.waitForTimeout(300);await look(p,p,'rm-diulas');await full(p,'rm-diulas');
 await p.evaluate(()=>location.hash='#/sesi');await p.waitForTimeout(100);await look(p,p,'ov-diulas');
 await go('campur');await vis(p,'[data-ulas]').click();await look(p,p,'ov-sh-ulas',false);await shut();
 // progress
 await p.locator('a[href="#/sesi/progres"]').first().click();await look(p,p,'progres');await full(p,'progres');await p.locator('[data-tgt="1"]').click();await has(p,/Target: 6/,p.tag);for(let i=0;i<5;i++)await p.locator('[data-tgt="-1"]').click();ok(await p.locator('[data-tgt="-1"]').isDisabled(),p.tag+' target min');await p.goBack();await go('kosong','sesi/progres');await look(p,p,'progres-kosong');
 // unpaid: cancel, then pay through the booking prototype into the room
 await go('campur');await vis(p,'[data-batal=p5q8]').click();await has(p,/Batalkan pesanan ini/,p.tag);await p.locator('#sh .mid').click();await vis(p,'[data-batal=p5q8]').click();await p.locator('[data-ya]').click();ok((await p.evaluate(()=>D.L.length))===3,p.tag+' unpaid released');await look(p,p,'ov-lepas',false);
 await go('campur');await vis(p,'[data-bayar]').click();await p.waitForURL(/kasus=tunda/);await has(p,/Selesaikan pembayaran/,p.tag);await p.goBack();await p.waitForURL(/prototype-sesi-saya/);ok((await p.evaluate(()=>D.L.length))===4,p.tag+' unpaid still there');
 await vis(p,'[data-bayar]').click();await p.waitForURL(/kasus=tunda/);await p.getByText('Selesaikan pembayaran').click();await p.locator('#sh [data-ok]').click();await p.getByText('Buka ruang sesi').click();await p.waitForURL(/prototype-sesi-saya/);if(v==='B')await has(p,/Sel/,p.tag);await look(p,p,'rm-dibayar');ok(await p.evaluate(()=>D.L.length===4&&!D.L.some(b=>b.fase==='tunda')),p.tag+' paid becomes one session');
 // full booking as a guest, in person, with address and note, through the switcher frame
 const sw=await make(d,v+'flow');await sw.goto(base+`index.html?variant=${v}&view=${d==='p'?'phone':'desktop'}&case=pesan`);await sw.waitForTimeout(500);let f=sw.frames()[1];
 const A='Jl. Kenanga No. 12, Menteng',N='Tolong mulai dari soal nomor 4';await f.locator('[data-book]').filter({visible:true}).first().click();await f.waitForURL(/prototype-booking/);await f.locator('[data-do=cara]').click();await f.locator('[data-cara=Offline]').click();await f.locator('#sh [data-mem=alamat]').fill(A);await f.locator('#sh .cta').click();await f.locator('.fx [data-do=bayar]').click();await f.locator('#sh [data-mem=catatan]').fill(N);await look(sw,f,'bayar',false);await f.locator('[data-ok]').click();await f.locator('.cta[data-akun]').click();await f.locator('#sh [data-ok]').click();await has(f,/Sampai ketemu besok/,sw.tag);await f.getByText('Buka ruang sesi').click();await f.waitForURL(/prototype-sesi-saya/);
 ok(new RegExp(`/${L}\\.html`).test(f.url()),sw.tag+' returns to the same variant: '+f.url());ok(!/Kenanga|nomor/.test(decodeURIComponent(f.url())),sw.tag+' no address or note in url');const b=await f.evaluate(()=>D.L.at(-1));ok(b.tutor==='anita'&&b.materi==='Fungsi kuadrat'&&b.d===0&&b.h===11&&b.mode==='Offline'&&b.alamat===A&&b.titip===N,sw.tag+' booking arrived whole '+JSON.stringify(b));await look(sw,f,'room');
 if(v==='C'&&d==='p')await f.locator('[data-sb=info]').click();await has(f,/Kenanga/,sw.tag+' address shown');await has(f,/soal nomor 4/,sw.tag+' note shown');if(v==='C'&&d==='p')await f.locator('#sh .x').click();
 await sw.locator('[data-t=jalan]').click();await sw.waitForTimeout(150);ok(await f.evaluate(()=>document.body.classList.contains('f-jalan')),sw.tag+' clock');await sw.locator('[data-t=selesai]').click();await sw.waitForTimeout(150);ok(await f.evaluate(()=>document.body.classList.contains('f-selesai')),sw.tag+' clock after');await f.goto(f.url().split('?')[0]+'?kasus=kosong#/sesi').catch(()=>{});await sw.close();
 await p.close()}
// switcher
if(!only){const s=await make('d','switch');await s.goto(base+'index.html');await s.waitForTimeout(1500);await s.screenshot({path:path.join(out,'switch-board.png')});for(const x of ['B','C','A']){await s.locator('[data-s="1"]').click();ok(s.url().includes('variant='+x),'switch to '+x)}await s.keyboard.press('ArrowLeft');ok(s.url().includes('variant=C'),'arrow key');await s.locator('[data-w=desktop]').click();await s.locator('[data-p]').click();ok(s.url().includes('papan=0'),'board toggle');
 for(const c of await s.locator('#bar option').evaluateAll(o=>o.map(x=>x.value))){await s.selectOption('#bar select',c);await s.waitForTimeout(250);ok(s.url().includes('case='+c),'case '+c);ok(await s.frames()[1].evaluate(()=>document.querySelector('#app').innerText.length>40),'case renders '+c)}
 await s.screenshot({path:path.join(out,'switch-desktop.png')});const m=await make('p','switch');await m.goto(base+'index.html');await m.waitForTimeout(500);ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'switcher phone overflow')}
await br.close();console.log(`${n} checks, ${bad.length} problems`);bad.forEach(b=>console.log('-',b));process.exit(bad.length?1:0)})().catch(e=>{console.log('CRASH',e.message.slice(0,900),'\n',bad.join('\n'));process.exit(2)});
