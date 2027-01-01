// PROTOTYPE, throwaway. Booking state and shared pieces. Tutors, photos and chrome come from ../prototype-find-tutor/data.js.
// S (in the URL): tutor, pilih "day-hour", jenjang, mapel, materi, cara. P (memory only): address, note, promo. An address must never be in a URL.
const V=document.documentElement.dataset.v,P={alamat:'',catatan:'',promo:V==='b'||V==='d',akun:false,err:'',gone:null,done:!!S.selesai,held:false};
document.write('<dialog id="sh"></dialog>');
const T=()=>TUTORS.find(t=>t.id===S.tutor);
const topics=()=>{const t=T();return t?materi(t).filter(m=>!S.jenjang||!t.kelas.includes(S.jenjang)||m[2]===S.jenjang):MATERI.filter(m=>m[2]===S.jenjang&&(!S.mapel||S.materi||m[1]===S.mapel))};
const M=()=>{const m=MATERI.find(m=>m[0]===S.materi);if(m)return m;const a=topics();return a.length===1?a[0]:null};
const teach=m=>TUTORS.filter(t=>t.mapel===m[1]&&t.kelas.includes(m[2])&&times(t).length&&(S.cara!=='Offline'||t.cara.includes('Offline'))).sort((a,b)=>ord.cepat(a,b)||b.rating-a.rating);
const mode=()=>S.cara==='Offline'&&T()?.cara.includes('Offline')?'Offline':'Online';
const best=()=>{const m=M(),t=m&&teach(m)[0];if(t){S.tutor=t.id;S.pilih=first(t).join('-')}};
const at=()=>chosen(T());
const tgl=([d])=>`${HARI[d][2]}, ${HARI[d][1]} Januari`,jj=([,h])=>`${jam(h)} sampai ${jam(h+1)} WIB`;
const disc=()=>P.promo?Math.min(T().harga*.2,25):0,total=()=>T().harga-disc();
const esc=s=>s.replace(/[&<"]/g,c=>({'&':'&amp;','<':'&lt;','"':'&quot;'}[c]));
const drop=()=>{const t=T(),[d,h]=at();t.free[d]=t.free[d].filter(x=>x!==h);P.gone={t:t.id,d,h};delete S.pilih;delete S.lihat};
const alts=()=>{const g=P.gone,t=TUTORS.find(x=>x.id===g.t),far=([d,h])=>Math.abs((d-g.d)*24+h-g.h);return{t,same:times(t).sort((a,b)=>far(a)-far(b)).slice(0,2),other:teach(M()).filter(x=>x!==t&&x.free[g.d].includes(g.h)).slice(0,1)}};
const goneTitle=()=>`${jam(P.gone.h)} barusan diambil.`;
const goneBody=short=>{const a=alts();return`<p>${short?'':'Ada yang pesan jam itu lebih dulu. Pilihanmu yang lain masih tersimpan, dan belum ada yang dibayar.'}${short?'Belum ada yang dibayar.':''}</p><div class="alts">${a.same.map(x=>`<button data-alt="${a.t.id}" data-p="${x.join('-')}">${a.t.nama}, ${kapan(x)}</button>`).join('')}${a.other.map(x=>`<button data-alt="${x.id}" data-p="${P.gone.d}-${P.gone.h}">${x.nama}, tetap ${kapan([P.gone.d,P.gone.h])} (${rp(x.harga)})</button>`).join('')}</div>`};
// pickers
const pickTopic=()=>`${T()?'':`<div class="lvl">${JENJANG.map(j=>`<button data-jj="${j}" aria-pressed="${S.jenjang===j}">${j}</button>`).join('')}</div>`}${T()||S.jenjang?`<ul class="list">${topics().map(m=>`<li><button data-topic="${m[0]}" aria-pressed="${M()===m}">${m[0]}<small>${T()?m[2]:m[1]}</small></button></li>`).join('')}</ul>`:'<p>Pilih jenjangmu dulu.</p>'}`;
const pickTutor=()=>{const L=teach(M());return L.map((t,i)=>{const a=times(t),h=a.filter(x=>x[0]===a[0][0]).slice(0,3);return`<div class="trow"><div class="fc ${t.w}">${face(t,.56,.5)}</div><div>${!i&&L.length>1?'<span class="best">Paling cocok</span>':''}<div class="l1"><h3>${t.nama}</h3><b>${rp(t.harga)}</b></div>${star(t)}<div class="hrs"><span>${HARI[a[0][0]][3]}</span>${h.map(x=>`<button data-alt="${t.id}" data-p="${x.join('-')}">${jam(x[1])}</button>`).join('')}<button data-jam="${t.id}">Jam lain</button></div></div></div>`}).join('')};
const pickMode=()=>{const t=T();return`<div class="opt"><button data-cara="Online" aria-pressed="${mode()==='Online'}"><b>Online</b>Di ruang belajar TutorDek</button>${t.cara.length>1?`<button data-cara="Offline" aria-pressed="${mode()==='Offline'}"><b>Ketemu langsung</b>${t.nama} datang ke tempatmu di ${t.kota}</button>`:''}</div>${t.cara.length<2?`<p class="demo" style="margin-top:8px">${t.nama} cuma ngajar online.</p>`:''}${mode()==='Offline'?address():''}`};
const address=()=>`<label class="fld">Alamat lengkap di ${T().kota}<small style="font-weight:400">Cuma ${T().nama} yang bisa lihat.</small><textarea rows="2" data-mem="alamat" autocomplete="street-address">${esc(P.alamat)}</textarea></label>${P.err?`<p class="err" role="alert">${P.err}</p>`:''}`;
const note=()=>`<label class="fld">Ada yang mau dibahas khusus? <small style="font-weight:400">Boleh dikosongkan.</small><textarea rows="2" data-mem="catatan" placeholder="Misalnya: bingung soal nomor 4">${esc(P.catatan)}</textarea></label>`;
const promo=()=>{const d=Math.min(T().harga*.2,25);return`<button class="promo" data-promo aria-pressed="${P.promo}"><span><b>BELAJAR20</b>${P.promo?`Kamu hemat ${rp(d)}`:`Hemat ${rp(d)} untuk sesi ini`}</span><span>${P.promo?'Lepas':'Pakai'}</span></button>`};
const sums=()=>`<div class="sum"><div><span>Satu sesi, 1 jam</span><span>${rp(T().harga)}</span></div>${P.promo?`<div><span>BELAJAR20</span><span>-${rp(disc())}</span></div>`:''}<div class="tot"><span>Total</span><span>${rp(total())}</span></div></div>`;
const DEMO='<p class="demo">Ini demo: nggak ada uang yang ditarik dan nggak ada tutor yang datang.</p>';
const nexts=()=>`<div class="next"><a class="cta" href="#">Buka ruang sesi</a><a href="#">Baca dulu: ${M()[0]}</a><a href="#">Simpan ke kalender</a></div><p class="demo">Berubah pikiran? Batalkan dari Sesi Saya.</p>`;
const akun=()=>`<h2>Simpan pesananmu</h2><p>Bikin akun biar sesi ini masuk ke Sesi Saya. Pilihanmu nggak hilang.</p><div class="white"><label class="fld">Email<input type="email"></label><label class="fld">Kata sandi<input type="password"></label></div><button class="cta" data-akun>Daftar dan lanjut</button><button class="lnk" data-akun>Sudah punya akun? Masuk</button><p class="demo">Isinya diputuskan di tiket halaman depan. Di prototipe ini boleh dikosongkan.</p>`;
// chrome: tabs hide during booking, desktop keeps logo and close
const X='<path d="M6 6l12 12M18 6 6 18"/>',out=()=>'../prototype-find-tutor/d.html?'+new URLSearchParams({...(S.dari||S.tutor&&!S.auto?{tutor:S.tutor||''}:{}),...(S.pilih?{pilih:S.pilih}:{}),bk:V});
const BHEAD=back=>`<header>${back?`<button class="acc" data-back aria-label="Kembali">${svg('back')}</button>`:`<a class="acc" href="${out()}" aria-label="Kembali">${svg('back')}</a>`}${LOGO}<a class="acc" href="${out()}" aria-label="Tutup pemesanan"><svg class="ic" viewBox="0 0 24 24">${X}</svg></a></header>`;
// no tutor known yet: three of them wait at the bottom edge
const trio=()=>`<div class="trio">${['dessy','anita','bella'].map(i=>`<span>${face(TUTORS.find(t=>t.id===i),.52,.5)}</span>`).join('')}</div>`;
// sheets
let SH=null;const open=f=>{SH=f;$('#sh').innerHTML=pic('<button class="x" data-x aria-label="Tutup">✕</button>'+f());if(!$('#sh').open)$('#sh').showModal()},shut=()=>{SH=null;$('#sh').close()};
const pic=h=>h.replaceAll('src="img/','src="../prototype-find-tutor/img/');
const top0=()=>{draw();scrollTo(0,0)};
// the one place a booking is attempted
function confirm_(){if(mode()==='Offline'&&P.alamat.trim().length<10){P.err='Tulis alamat lengkapnya dulu, ya.';hook.addr?.();draw();$('[data-mem=alamat]')?.focus();return}
 P.err='';if(!P.akun)return open(akun);if(S.kasus==='rebut'&&!P.lost){P.lost=1;P.baru=0;drop();shut();return top0()}shut();if(hook.held&&!P.held&&(hook.held!=='guest'||P.baru)){P.held=true;top0();return hook.onheld?.()}P.done=true;top0()}
const hook={};
function start(view){if(S.kasus==='tunda')P.akun=P.held=true;if(S.kasus==='gone'){P.akun=true;P.lost=1;drop()}run(()=>{document.body.className='bk v'+V;if(SH)setTimeout(()=>SH&&($('#sh').innerHTML=pic('<button class="x" data-x aria-label="Tutup">✕</button>'+SH())));parent.postMessage({B:{...S}},'*');return pic(view())})}
addEventListener('input',e=>{const k=e.target.dataset.mem;if(k)P[k]=e.target.value});
addEventListener('click',e=>{const c=s=>e.target.closest(s);let b;
 if(c('[data-x]')||e.target.id==='sh')return shut();
 if(b=c('[data-jj]')){S.jenjang=b.dataset.jj;delete S.materi;delete S.mapel;return draw()}
 if(b=c('[data-topic]')){const m=MATERI.find(m=>m[0]===b.dataset.topic);[S.materi,S.mapel,S.jenjang]=m;if(T()&&!materi(T()).includes(m)){delete S.tutor;delete S.pilih}return hook.topic()}
 if(b=c('[data-alt]')){S.tutor=b.dataset.alt;S.pilih=b.dataset.p;delete S.lihat;P.gone=null;return hook.time()}
 if(b=c('[data-jam]')){S.tutor=b.dataset.jam;delete S.pilih;delete S.lihat;return hook.jam()}
 if(c('[data-slot]')){P.gone=null;return hook.slot?.()}
 if(b=c('[data-cara]')){S.cara=b.dataset.cara;P.err='';return draw()}
 if(c('[data-promo]')){P.promo=!P.promo;return draw()}
 if(c('[data-akun]')){P.akun=true;P.baru=1;return confirm_()}
 if(c('[data-ok]'))return confirm_();
 if(b=c('[data-do]'))return hook.go(b.dataset.do);
 if(c('[data-back]'))return hook.back()});
