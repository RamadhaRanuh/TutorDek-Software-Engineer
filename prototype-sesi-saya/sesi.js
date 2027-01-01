// PROTOTYPE, throwaway. Learner state and the pieces all three variants share. Tutors, photos and chrome come from ../prototype-find-tutor/data.js.
// Product routes are shown as hashes: #/sesi, #/sesi/{id}, #/sesi/progres, #/masuk. Everything lives in memory.
// window.name carries that memory across the jump to and from the booking prototype, so an address or note never touches a URL.
// "Today" is Friday 1 January 2027, 17.00; day 0 is tomorrow, as in data.js.
const V=document.documentElement.dataset.v,PAPAN=V!=='a'&&S.papan!=='0';
const e_=s=>String(s).replace(/[&<"]/g,c=>({'&':'&amp;','<':'&lt;','"':'&quot;'}[c]));
const pic=h=>h.replaceAll('src="img/','src="../prototype-find-tutor/img/');
const B=(id,tutor,materi,d,h,fase,o)=>({id,tutor,materi,d,h,fase,mode:'Online',alamat:'',titip:'',catatan:'',chat:[],gambar:[],ulasan:null,...o});
const akan=(f='akan',o)=>B('k7f2','anita','Fungsi kuadrat',0,11,f,{titip:'Aku bingung kenapa grafiknya bisa kebalik.',...o});
const beres=o=>B('b3m9','bella','Gerak lurus',-3,15,'selesai',{catatan:'Jarak itu panjang jalannya. Perpindahan cuma dari titik awal ke titik akhir.\n\nv = s / t, cek satuannya dulu!\n\nUlangi soal nomor 3.',chat:['Kak, boleh bahas soal nomor 3 juga?'],...o});
const lama=()=>B('f1x4','fransiska','Bahasa Inggris SMA',-11,16,'selesai',{catatan:'Kata baru: although, despite, however.',ulasan:{b:5,s:'Tulisanku dikoreksi satu-satu, jadi tahu salahnya di mana.'}});
const tunda=()=>B('p5q8','rizky','Sel',2,13,'tunda');
const NILAI=[['Gerak lurus',4,'30 Desember'],['Fungsi kuadrat',3,'28 Desember'],['Struktur atom',5,'21 Desember']];
const KASUS={kosong:()=>({L:[],nilai:[]}),tunda:()=>({L:[tunda()],nilai:[]}),besok:()=>({L:[akan()],nilai:[]}),jalan:()=>({L:[akan('jalan')],nilai:[]}),selesai:()=>({L:[beres()],nilai:NILAI.slice(0,1)}),
 campur:()=>({L:[tunda(),akan(),beres(),lama()],nilai:NILAI}),contoh:()=>({L:[akan(),beres()],nilai:NILAI,contoh:1}),tatap:()=>({L:[akan('akan',{mode:'Offline',alamat:'Jl. Melati No. 8, Tebet, Jakarta Selatan'})],nilai:[]}),
 batal:()=>({L:[akan('batal')],nilai:[]}),tamu:()=>({L:[],nilai:[],tamu:1})};
let mem={};try{mem=JSON.parse(window.name||'{}')||{}}catch{}
const balik=performance.getEntriesByType('navigation')[0]?.type==='back_forward';
let D=mem.D&&(S.dari==='pesan'||balik)?mem.D:{target:5,...(KASUS[S.kasus]||KASUS.campur)()};
if(mem.baru){const n=mem.baru,old=D.L.find(b=>b.id===D.bayar),id='n'+(D.L.length+1)+'w6';D.L=D.L.filter(b=>b!==old);D.tamu=0;D.L.push(B(id,n.tutor,n.materi,n.d,n.h,'akan',{mode:n.mode,alamat:n.alamat,titip:n.catatan||old?.titip||''}));delete D.bayar;history.replaceState(0,'',location.href.split('#')[0]+'#/sesi/'+id)}
const simpan=()=>{window.name=JSON.stringify({v:V,D})};
// words for a booking
const Tu=b=>TUTORS.find(t=>t.id===b.tutor);
const BLN=['Januari','Februari','Desember'];
const hr=b=>{const x=new Date(Date.UTC(2027,0,2+b.d)),n=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'][x.getUTCDay()];return{n,s:n.slice(0,3),t:x.getUTCDate(),b:x.getUTCMonth()===11?'Desember':BLN[x.getUTCMonth()]}};
const fase=b=>b.intip?'jalan':b.fase;
const hari=b=>b.d===0&&b.fase==='akan'?'besok':hr(b).n,Kap=s=>s[0].toUpperCase()+s.slice(1);
const tgl=b=>`${hr(b).n}, ${hr(b).t} ${hr(b).b}`,pukul=b=>`${jam(b.h)} sampai ${jam(b.h+1)} WIB`;
const lama_=b=>b.d===0?'18 jam lagi':`${b.d+1} hari lagi`;
const di=b=>b.mode==='Online'?'Online, di ruang ini':'Ketemu langsung di '+e_(b.alamat);
const bayar=b=>Tu(b).harga-Math.min(Tu(b).harga*.2,25);
const perlu=b=>b.fase==='selesai'&&!b.ulasan;
const RANK=b=>({jalan:0,tunda:1,akan:2}[b.fase]??(perlu(b)?3:9));
const urut=()=>D.L.slice().sort((a,b)=>RANK(a)-RANK(b)||(RANK(a)<3?a.d*24+a.h-b.d*24-b.h:b.d-a.d));
const ruang=b=>'#/sesi/'+b.id;
const lagi=b=>'../prototype-booking/d.html?'+new URLSearchParams({tutor:b.tutor,materi:b.materi,mapel:Tu(b).mapel,jenjang:MATERI.find(m=>m[0]===b.materi)[2]});
const CARI='../prototype-find-tutor/d.html',PILIHKAN='../prototype-booking/d.html?auto=1';
// the one action a session asks for, in words
const aksi=(b,c='cta')=>b.fase==='tunda'?`<button class="${c}" data-bayar="${b.id}">Lanjut bayar</button>`:b.fase==='jalan'?`<a class="${c}" href="${ruang(b)}">Masuk ruang sesi</a>`:b.fase==='akan'?`<a class="${c}" href="${ruang(b)}">Buka ruang sesi</a>`:perlu(b)?`<button class="${c}" data-ulas="${b.id}">Tulis ulasan</button>`:`<a class="${c}" href="${lagi(b)}">Pesan ${Tu(b).nama} lagi</a>`;
const SIM='Simulasi: nggak ada panggilan video, dan kameramu nggak nyala.';
const AWAL=b=>b.intip?`<p class="awal">Kamu masuk lebih awal buat lihat-lihat. Sesinya tetap ${hari(b)} ${jam(b.h)}.</p>`:'';
const coba=b=>`<button class="lnk" data-intip="${b.id}">Coba ruangnya sekarang (demo)</button>`;
const keluar=b=>b.intip?`<button class="lnk" data-keluar="${b.id}">Keluar dari ruang</button>`:`<a class="lnk" href="#/sesi">Keluar dari ruang</a>`;
const batalkan=b=>`<button class="lnk" data-batal="${b.id}">${b.fase==='tunda'?'Batalkan pesanan':'Batalkan sesi'}</button>`;
// notes, chat, drawing board, review
const catatan=(b,rows=6)=>`<div class="cat"><textarea rows="${rows}" maxlength="10000" data-cat="${b.id}" aria-label="Catatanmu" placeholder="Tulis yang mau kamu ingat.">${e_(b.catatan)}</textarea><small data-st>${b.catatan?'Tersimpan. ':''}Cuma kamu yang bisa lihat.</small></div>`;
const chat=(b,o={})=>`<div class="chat"><ul>${o.titip&&b.titip?`<li><small>Dari pesananmu</small>${e_(b.titip)}</li>`:''}${b.chat.map(c=>`<li>${e_(c)}</li>`).join('')}${!b.chat.length&&!(o.titip&&b.titip)?`<li class="nol">Belum ada chat. Tanya apa saja soal ${b.materi}.</li>`:''}</ul>${b.fase==='batal'?'<small>Sesinya batal, jadi chat ini ditutup.</small>':`<form data-chat="${b.id}"><input maxlength="2000" aria-label="Chat ke ${Tu(b).nama}" placeholder="Chat ke ${Tu(b).nama}" autocomplete="off"><button>Kirim</button></form><small>Ini demo: chat-mu tersimpan, tapi ${Tu(b).nama} nggak bisa balas.</small>`}</div>`;
const WARNA=[['#062F5E','Biru tua'],['#0763C0','Biru'],['#B34700','Cokelat']];let warna=0;
const papan=b=>{const ro=b.fase==='batal';return`<div class="papan">${ro?'':`<div class="alat">${WARNA.map((w,i)=>`<button class="wr" data-warna="${i}" aria-pressed="${warna===i}" aria-label="Pena ${w[1]}"><i style="background:${w[0]}"></i></button>`).join('')}<span></span><button data-urung="${b.id}">Urungkan</button><button data-bersih="${b.id}">Bersihkan</button></div>`}<canvas data-papan="${b.id}" aria-label="Papan gambar"></canvas>${b.gambar.length||ro?'':'<p class="ajak">Gambar di sini pakai jari atau mouse.</p>'}</div>`};
const bintang=(b,n=b.ulasan?.b||0)=>`<div class="btg" role="group" aria-label="Kasih bintang">${[1,2,3,4,5].map(i=>`<button data-btg="${i}" data-id="${b.id}" aria-label="${i} bintang" aria-pressed="${i===n}" class="${i<=n?'isi':''}">${i<=n?'★':'☆'}</button>`).join('')}</div>`;
const ulasanku=b=>`<div class="ulasanku"><b aria-label="${b.ulasan.b} dari 5 bintang">${'★'.repeat(b.ulasan.b)}${'☆'.repeat(5-b.ulasan.b)}</b><p>${e_(b.ulasan.s)}</p><small>Ulasanmu sudah tampil di profil ${Tu(b).nama}.</small></div>`;
// sheets: cancel and review stay popups, as the pages ticket decided
let SH=null,ul={};document.write('<dialog id="sh"></dialog>');$('#sh').addEventListener('close',()=>SH=null);
const buka=f=>{SH=f;const d=$('#sh');d.innerHTML=pic('<button class="x" data-x aria-label="Tutup">✕</button>'+f());if(!d.open)d.showModal();ukur()},tutup=()=>{SH=null;if($('#sh').open)$('#sh').close()};
const shBatal=b=>()=>{const p=b.fase==='tunda';return`<h2>${p?'Batalkan pesanan ini?':'Batalkan sesi ini?'}</h2><p><b>${b.materi} bareng ${Tu(b).nama}</b><br>${tgl(b)}, ${jam(b.h)}</p><p>Jamnya dilepas dan bisa diambil orang lain. ${p?'Belum ada yang dibayar.':'Ini demo, jadi nggak ada uang yang perlu dikembalikan.'} Ini nggak bisa diurungkan.</p><button class="ink" data-ya="${b.id}">Ya, batalkan</button><button class="lnk mid" data-x>Nggak jadi</button>`};
const shUlas=b=>()=>`<h2>Gimana sesi bareng ${Tu(b).nama}?</h2>${bintang(b,ul.b)}<label class="fld">Ceritain satu hal dari sesinya<textarea rows="3" maxlength="2000" data-ul placeholder="Misalnya: contohnya gampang dibayangin">${e_(ul.s||'')}</textarea></label>${ul.err?`<p class="err" role="alert">${ul.err}</p>`:''}<p class="demo">Tampil di profil ${Tu(b).nama} pakai nama depanmu. Cuma bisa dikirim sekali.</p><button class="cta" data-kirim="${b.id}">Kirim ulasan</button>`;
// chrome
const KEPALA=(back)=>{const inn=!D.tamu;return`<header>${back?`<a class="acc back" href="${back}" aria-label="Kembali">${svg('back')}</a>`:''}${LOGO}<nav class="wide"><a href="${CARI}">Cari Tutor</a><a href="#">Belajar</a><a href="#/sesi" class="on">Sesi Saya</a></nav>${inn?`<a class="acc akun" href="#" aria-label="Akun">${svg('akun')}</a>`:`<div class="wide auth"><a href="#/masuk">Masuk</a><a href="#" class="daftar">Daftar</a></div><a class="acc hp" href="#/masuk" aria-label="Masuk">${svg('akun')}</a>`}</header>`};
const TAB=`<nav class="tabs"><a href="${CARI}">${svg('cari')}Cari Tutor</a><a href="#">${svg('belajar')}Belajar</a><a href="#/sesi" class="on">${svg('sesi')}Sesi Saya</a></nav>`;
const CONTOH=()=>D.contoh?'<p class="contoh">Kamu lagi pakai data contoh. <a href="#">Bikin akunmu sendiri</a></p>':'';
const trio=()=>`<div class="trio">${['dessy','anita','bella'].map(i=>`<span>${face(TUTORS.find(t=>t.id===i),.52,.5)}</span>`).join('')}</div>`;
const selesaiN=()=>D.L.filter(b=>b.fase==='selesai').length;
// progress has its own page, the same in every variant; only the way in differs
const progres=()=>`<div class="prg"><h1>Progres</h1>${D.nilai.length||selesaiN()?`<div class="angka"><p><b>${selesaiN()}</b>sesi selesai</p><p><b>${D.nilai.length}</b>materi selesai</p></div>
<section class="sky tgt"><div><h2>Target: ${D.target} materi</h2><p>${D.nilai.length>=D.target?'Sudah tercapai. Mau naikin lagi?':`Tinggal ${D.target-D.nilai.length} lagi.`}</p></div><div class="stp"><button data-tgt="-1" aria-label="Kurangi target" ${D.target<2?'disabled':''}>−</button><button data-tgt="1" aria-label="Tambah target" ${D.target>14?'disabled':''}>+</button></div></section>
<section><h2>Nilai latihan</h2><ul class="nl">${D.nilai.map(n=>`<li><div><b>${n[0]}</b><small>${n[2]}</small></div><span><b>${n[1]}</b> dari 5 benar</span><a class="lnk" href="#">Ulangi</a></li>`).join('')||'<li>Belum ada latihan.</li>'}</ul></section>`:`<p class="bsr">Belum ada yang bisa dihitung. Kerjakan satu latihan, nanti nilainya muncul di sini.</p><a class="cta pas" href="#">Mulai latihan pertama</a>`}</div>`;
const tamu=()=>`<div class="ksg blue"><div class="tx"><h1>Sesimu kumpul di sini.</h1><p>Masuk buat lihat jadwal, catatan, dan chat sama tutormu.</p><div class="bt"><a class="cta" href="#/masuk">Masuk</a><a class="lnk" href="${CARI}">Cari tutor dulu</a></div></div>${trio()}</div>`;
const form=(c='cta')=>`<form data-masuk><label class="fld">Email<input type="email" autocomplete="off"></label><label class="fld">Kata sandi<input type="password" autocomplete="off"></label><button class="${c}">Masuk</button></form>`;
// drawing board: strokes are kept as shares of the width, so they redraw at any size
let pena=null;
function ukur(){$$('canvas[data-papan]').forEach(c=>{const r=devicePixelRatio||1,w=c.clientWidth;if(!w)return;c.width=w*r;c.height=c.clientHeight*r;lukis(c)})}
function lukis(c){const b=D.L.find(x=>x.id===c.dataset.papan),g=c.getContext('2d'),w=c.width;g.clearRect(0,0,w,c.height);g.lineCap=g.lineJoin='round';g.lineWidth=3*(devicePixelRatio||1);b.gambar.forEach(s=>{g.strokeStyle=WARNA[s.w][0];g.beginPath();s.p.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x*w,y*w));g.stroke()})}
const titik=(c,e)=>{const r=c.getBoundingClientRect();return[+((e.clientX-r.left)/r.width).toFixed(4),+((e.clientY-r.top)/r.width).toFixed(4)]};
addEventListener('pointerdown',e=>{const c=e.target.closest?.('canvas[data-papan]');if(!c)return;const b=D.L.find(x=>x.id===c.dataset.papan);if(b.fase==='batal')return;c.setPointerCapture(e.pointerId);const p=titik(c,e);pena={c,s:{w:warna,p:[p,[p[0]+.001,p[1]]]}};b.gambar.push(pena.s);$('.ajak',c.parentNode)?.remove();lukis(c)});
addEventListener('pointermove',e=>{if(pena){pena.s.p.push(titik(pena.c,e));lukis(pena.c)}});
['pointerup','pointercancel'].forEach(k=>addEventListener(k,()=>{if(pena){pena=null;simpan()}}));
addEventListener('resize',ukur);
// routing and drawing
const rute=()=>location.hash.slice(2).split('/');
const kini=()=>{const[a,id]=rute();return a==='sesi'&&id&&id!=='progres'?D.L.find(b=>b.id===id):null};
let VAR;
function gambar(atas){const[a,id]=rute(),y=scrollY,b=kini();let h,k='ov';
 if(a==='masuk'){k='masuk';h=`<header>${`<a class="acc back show" href="#/sesi" aria-label="Kembali">${svg('back')}</a>`}${LOGO}<span class="acc show"></span></header>`+VAR.masuk()}
 else if(D.tamu)h=KEPALA()+tamu()+FOOT+TAB;
 else if(id==='progres'){k='pr';h=KEPALA('#/sesi')+`<a class="bck" href="#/sesi">← Sesi Saya</a>`+progres()+FOOT+TAB}
 else if(b){k='rm f-'+fase(b);h=KEPALA('#/sesi')+VAR.ruang(b,Tu(b),fase(b))+(VAR.penuh?'':FOOT)+TAB}
 else if(id){h=KEPALA('#/sesi')+'<div class="prg"><h1>Sesi ini nggak ketemu.</h1><a class="cta pas" href="#/sesi">Ke Sesi Saya</a></div>'+FOOT+TAB}
 else h=KEPALA()+CONTOH()+VAR.daftar(urut())+FOOT+TAB;
 document.body.className='ss v'+V+' '+k;$('#app').innerHTML=pic(h);if(SH)buka(SH);ukur();simpan();scrollTo(0,atas?0:y);VAR.usai?.()}
function mulai(v){VAR=v;if(!location.hash.startsWith('#/'))history.replaceState(0,'',location.href.split('#')[0]+'#/'+(S.hal||'sesi'));gambar(true)}
addEventListener('hashchange',()=>{tutup();D.L.forEach(b=>{if(b!==kini())delete b.intip});gambar(true)});
addEventListener('message',e=>{const w=e.data?.waktu;if(!w)return;const b=kini()||urut().find(b=>['jalan','akan','selesai'].includes(b.fase));if(!b)return toast('Nggak ada sesi buat digeser waktunya.');delete b.intip;b.fase=w;tutup();VAR.waktu?.(b);if(kini())gambar(true);else location.hash=ruang(b)});
addEventListener('input',e=>{const t=e.target;if(t.dataset.cat){const b=D.L.find(b=>b.id===t.dataset.cat);b.catatan=t.value;simpan();$('[data-st]',t.parentNode).textContent='Tersimpan. Cuma kamu yang bisa lihat.'}if('ul'in t.dataset)ul.s=t.value});
addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(f.dataset.chat){const i=$('input',f),v=i.value.trim();if(!v)return i.focus();D.L.find(b=>b.id===f.dataset.chat).chat.push(v);const sh=!!SH;gambar();const n=$((sh?'#sh ':'#app ')+'[data-chat] input');n?.focus({preventScroll:true});const u=$('ul',n?.closest('.chat'));if(u)u.scrollTop=u.scrollHeight}
 if('masuk'in f.dataset){D={target:5,...KASUS.kosong()};location.hash='#/sesi'}});
addEventListener('click',e=>{const c=s=>e.target.closest(s);let b;const S_=x=>D.L.find(b=>b.id===x);
 if(c('[data-x]')||e.target.id==='sh')return tutup();
 if(b=c('[data-bayar]')){const x=S_(b.dataset.bayar);D.bayar=x.id;simpan();return location.href=lagi(x)+`&pilih=${x.d}-${x.h}&kasus=tunda`}
 if(b=c('[data-batal]'))return buka(shBatal(S_(b.dataset.batal)));
 if(b=c('[data-ya]')){const x=S_(b.dataset.ya),p=x.fase==='tunda';tutup();if(p){D.L=D.L.filter(y=>y!==x);toast('Pesanan dibatalkan. Jamnya sudah dilepas.')}else{x.fase='batal';delete x.intip}return gambar(true)}
 if(b=c('[data-ulas]')){ul={};return buka(shUlas(S_(b.dataset.ulas)))}
 if(b=c('[data-btg]')){const x=S_(b.dataset.id);if(!SH)ul={};ul.b=+b.dataset.btg;ul.err='';return buka(shUlas(x))}
 if(b=c('[data-kirim]')){ul.err=!ul.b?'Pilih bintangnya dulu, ya.':(ul.s||'').trim().length<5?'Tulis sedikit ceritanya, minimal 5 huruf.':'';const x=S_(b.dataset.kirim);if(ul.err)return buka(SH);x.ulasan={b:ul.b,s:ul.s.trim()};tutup();toast('Makasih! Ulasanmu sudah masuk.');return gambar()}
 if(b=c('[data-intip]')){const x=S_(b.dataset.intip);x.intip=1;VAR.waktu?.(x);return gambar(true)}
 if(b=c('[data-keluar]')){delete S_(b.dataset.keluar).intip;VAR.waktu?.(S_(b.dataset.keluar));return gambar(true)}
 if(b=c('[data-warna]')){warna=+b.dataset.warna;return gambar()}
 if(b=c('[data-urung]')){const x=S_(b.dataset.urung);if(x.gambar.length)x.gambar.pop();else if(x.buang){x.gambar=x.buang;delete x.buang}return gambar()}
 if(b=c('[data-bersih]')){const x=S_(b.dataset.bersih);if(x.gambar.length){x.buang=x.gambar;x.gambar=[]}return gambar()}
 if(b=c('[data-tgt]')){D.target+=+b.dataset.tgt;return gambar()}
 if(c('[data-contoh]')){D={target:5,...KASUS.contoh()};return location.hash='#/sesi'}
 VAR.klik?.(c)});
