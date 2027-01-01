// PROTOTYPE, throwaway. State, routing and the pieces that behave the same in every variant. Each variant owns its layout.
// URL: p=''|materi|latihan|koleksi|tryout, m=lesson, k=collection, j=level. Everything else lives in P, in memory, and is gone on reload.
const P={akun:false,skor:{},simpan:{},tanya:{},buka:{},tulis:{},robot:[],lat:{},to:{},q:'',err:''},ACT={},VIEW={},HIDE=new Set(['latihan','tryout']);
const esc=s=>String(s).replace(/ \.\.\.$/,'\u00a0...').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const url=o=>'?'+new URLSearchParams(o),link=(o,t,c='',x='')=>`<a class="${c}" href="${url(o)}" data-go ${x}>${t}</a>`;
const btn=(d,v,t,c='',x='')=>`<button type="button" class="${c}" data-do="${d}" data-v="${esc(v)}" ${x}>${t}</button>`;
Object.assign(ICON,{dengar:'<path d="M4 9v6h4l5 4V5L8 9H4Zm13 0c1.5 2 1.5 4 0 6m2.5-9c3.5 4 3.5 8 0 12"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',unduh:'<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',robot:'<rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 8V4M9 13v2m6-2v2"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',lanjut:'<path d="m10 5 7 7-7 7"/>'});
const cur=()=>ML_(S.m),kolOf=m=>KOL.find(k=>k.isi.includes(m.id)),dari=()=>KOL_(S.k);
const keM=(m,x={})=>({p:'materi',m:m.id,...x}),fakta=m=>`${m.mapel} ${m.jj}, ${m.menit} menit`;
const pic_=h=>h.replaceAll('src="img/','src="../prototype-find-tutor/img/');
// chrome
const KEPALA=()=>{const f=HIDE.has(S.p),up=S.p==='latihan'?{p:'materi',m:S.m,...(S.k?{k:S.k}:{})}:S.k&&S.m?{p:'koleksi',k:S.k}:{};return`<header class="${f?'fokus':''}">${S.p?link(up,svg(f?'x':'back'),'acc',`aria-label="${f?'Tutup':'Kembali'}"`):''}${LOGO.replace('href="#"',`href="${url({})}" data-go`)}${f?link(up,'Tutup '+svg('x'),'tutup wide'):`<nav class="wide"><a href="../prototype-find-tutor/d.html">Cari Tutor</a>${link({},'Belajar','on')}<a href="#">Sesi Saya</a></nav><div class="wide auth">${P.akun?'<a href="#">Akun</a>':'<a href="#">Masuk</a><a href="#" class="daftar">Daftar</a>'}</div>`}${f?'<span class="acc" aria-hidden="true"></span>':`<a class="acc" href="#" aria-label="Akun">${svg('akun')}</a>`}</header>`};
const KAKI=()=>HIDE.has(S.p)?'':`${FOOT}<nav class="tabs"><a href="../prototype-find-tutor/d.html">${svg('cari')}Cari Tutor</a>${link({},svg('belajar')+'Belajar','on')}<a href="#">${svg('sesi')}Sesi Saya</a></nav>`;
document.write('<dialog id="sh"><div></div></dialog>');
let SHT=null;
const buka_=f=>{SHT=f;lukisSheet();if(!$('#sh').open)$('#sh').showModal();$('#sh').scrollTop=0},tutup_=()=>{SHT=null;if($('#sh').open)$('#sh').close()};
const lukisSheet=()=>{if(SHT)$('#sh>div').innerHTML=pic_(`<button class="x" data-do="tutup" aria-label="Tutup">${svg('x')}</button>`+SHT())};
function lukis(top){const y=scrollY,a=document.activeElement,key=a?.dataset?.do?`[data-do="${a.dataset.do}"][data-v="${CSS.escape(a.dataset.v||'')}"]`:a?.dataset?.mem?`[data-mem="${a.dataset.mem}"]`:0,pos=a?.selectionStart;
 document.body.className=`v${V_} p-${S.p||'lib'} ${HIDE.has(S.p)?'fokus':''}`;
 const v=S.p==='tryout'?viewTO:VIEW[S.p||'lib'];$('#app').innerHTML=pic_(KEPALA()+'<main>'+v(cur())+'</main>'+KAKI());lukisSheet();
 if(key){const e=$(key,SHT?$('#sh'):document);if(e){e.focus({preventScroll:true});if(pos!=null&&e.setSelectionRange)try{e.setSelectionRange(pos,pos)}catch{}}}
 document.title='PROTOTYPE '+V_.toUpperCase()+': '+(cur()?.nama||'Belajar');scrollTo(0,top?0:y)}
const isiS=o=>{Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,o)};
function go(o,rep){diam();tutup_();P.err='';isiS(o);history[rep?'replaceState':'pushState'](0,'',url(o));lukis(1)}
addEventListener('popstate',()=>{diam();tutup_();isiS(Object.fromEntries(new URLSearchParams(location.search)));lukis(1)});
const ke=s=>{const e=$(s);if(e)e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})};
// account: a stand-in, as in the booking prototype. What needed it continues afterwards.
let lanjut_=null;const akun_=(why,f)=>{if(P.akun)return f();lanjut_=f;buka_(()=>`<h2>Bikin akun dulu</h2><p>${why}</p><label class="fld">Email<input type="email"></label><label class="fld">Kata sandi<input type="password"></label>${btn('daftar','','Daftar dan lanjut','cta')}<p class="kecil">Cuma penanda di prototipe ini, boleh dikosongkan.</p>`)};
ACT.daftar=()=>{P.akun=true;tutup_();const f=lanjut_;lanjut_=null;f&&f()};ACT.tutup=tutup_;
// listen: the browser's own voice, as the app does today
let suara=null;const diam=()=>{suara=null;if('speechSynthesis' in window)speechSynthesis.cancel()};
ACT.dengar=v=>{if(suara===v){diam();return lukis()}if(!('speechSynthesis' in window))return toast('Browser ini belum bisa membacakan. Materinya tetap bisa dibaca.');diam();
 const [id,n]=v.split('|'),m=ML_(id),b=n===undefined?m.bagian:[m.bagian[n]],u=new SpeechSynthesisUtterance(b.map(x=>x[0]+'. '+x[1]).join('. '));u.lang='id-ID';const vs=speechSynthesis.getVoices(),id_=vs.find(x=>/^id/i.test(x.lang));if(id_)u.voice=id_;else toast('Browsermu belum punya suara Indonesia, jadi logatnya bisa aneh.');
 u.onend=u.onerror=()=>{if(suara===v){suara=null;lukis()}};suara=v;speechSynthesis.speak(u);lukis()};
ACT.unduh=id=>{const m=ML_(id),t=m.nama+'\n'+fakta(m)+'\n\n'+m.bagian.map(b=>b[0]+'\n'+b[1]).join('\n\n')+'\n\nMateri TutorDek\n',a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain;charset=utf-8'}));a.download='tutordek-'+id+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast('Materi tersimpan. Bisa dibaca tanpa internet.')};
const alat=(m,n)=>{const v=m.id+(n===undefined?'':'|'+n);return`<div class="alat">${btn('dengar',v,svg(suara===v?'stop':'dengar')+(suara===v?'Berhenti':'Dengarkan'),'',`aria-pressed="${suara===v}"`)}${btn('unduh',m.id,svg('unduh')+'Unduh')}</div>`};
// Robot Tutor: looks the words up in the lessons, like /api/assistant, but answers with the best section instead of whole lessons
const STOP=new Set('yang dan atau itu ini apa apakah kenapa bagaimana gimana cara kapan dari untuk dengan pada ada adalah bisa kalau jika aku kamu berapa jelaskan dong sih nya saja juga akan lebih satu dua'.split(' '));
const kata_=s=>(s.toLowerCase().match(/[\p{L}\p{N}²]+/gu)||[]).filter(x=>x.length>2&&!STOP.has(x));
const cariJawab=(q,m)=>{for(const l of ML)for(const s of l.soal)if(s[0]===q)return{m:l,n:s[4],soal:1};const t=kata_(q);let top=null;for(const l of ML)l.bagian.forEach((b,n)=>{const h=kata_(b[0]),w=new Set(kata_(b[1])),k=new Set(l.kunci.split(' '));let s=t.reduce((a,x)=>a+(k.has(x)?2:0)+(h.includes(x)?3:0)+(w.has(x)?x.length>6?2:1:0),0);if(s&&l===m)s+=1.5;if(s>=2&&(!top||s>top.s))top={m:l,n,s}});return top};
const robot=()=>{const m=cur(),t=m&&cocok(m);return`<div class="rb"><h2>Robot Tutor</h2><p class="kecil">Aku cari jawabannya di 15 materi TutorDek. Aku bukan AI dan bukan guru, jadi kadang nggak ketemu.</p><div class="chat" aria-live="polite">${P.robot.map(r=>`<p class="aku">${esc(r.q)}</p><div class="dia">${r.a?`${r.a.soal?'<b>Petunjuknya ada di sini:</b>':''}<p>${r.a.m.bagian[r.a.n][1]}</p>${link(keM(r.a.m),`Dari ${r.a.m.nama}, bagian ${r.a.n+1}`)}`:`<p>Aku belum punya materi yang cocok. Coba pakai kata lain, atau tanya orang beneran.</p>`}</div>`).join('')}</div>
${P.robot.length&&m?`<div class="jalan">${btn('keTanya','','Tanya teman')}<a href="${pesanUrl(m,t,first(t))}">Bahas bareng ${t.nama}</a></div>`:`<div class="saran">${(m||ML_('teorema-pythagoras')).bagian.map(b=>btn('robotTanya',b[0],b[0])).join('')}</div>`}
<form data-form="robot"><label class="fld">Pertanyaanmu<input data-mem="robot" value="${esc(P.tulis.robot||'')}" placeholder="Misalnya: hipotenusa itu apa?" autocomplete="off"></label>${P.err==='robot'?'<p class="err" role="alert">Tulis minimal 3 huruf, ya.</p>':''}<button class="cta">Tanya</button></form></div>`};
ACT.robot=q=>{P.err='';if(q)return ACT.robotTanya(q);buka_(robot)};
ACT.robotTanya=q=>{P.robot.push({q,a:cariJawab(q,cur())});P.tulis.robot='';P.err='';buka_(robot);$$('#sh .chat .aku').pop()?.scrollIntoView({block:'start'})};
ACT.keTanya=()=>{tutup_();hook_.tanya?.();if(!$('#tanya'))go(keM(cur(),S.k?{k:S.k}:{}));ke('#tanya')};const hook_={};
// questions under a lesson. Writing one needs an account; reading does not.
const daftarT=m=>P.tanya[m.id]??=(m.contoh?[{id:'c',t:m.contoh[0],n:m.contoh[1],k:m.contoh[2],c:1,b:[{t:m.contoh[3],n:m.contoh[4],k:m.contoh[5],c:1}]}]:[]);
const CT='<em class="ct">Contoh</em>';
const tanya=m=>{const L=daftarT(m),f=(k,l,ph,b)=>`<form data-form="${k}"><label class="fld">${l}<textarea rows="2" data-mem="${k}" placeholder="${ph}">${esc(P.tulis[k]||'')}</textarea></label>${P.err===k?'<p class="err" role="alert">Tulis sedikit lebih panjang, ya.</p>':''}<button class="sek">${b}</button></form>`;
 return`<section class="tanya" id="tanya"><h2>${L.length?'Tanya teman':'Belum ada yang nanya.'}</h2>${L.length?'':'<p>Kamu duluan? Pertanyaanmu pasti juga ada di kepala orang lain.</p>'}<ul>${L.map(q=>{const o=P.buka[m.id+q.id];return`<li id="tanya-${q.id}"><button class="tq" data-do="bukaT" data-v="${m.id+q.id}" aria-expanded="${!!o}"><b>${esc(q.t)}</b><span>${q.n}, ${q.k} ${q.c?CT:''}<u>${o?'Tutup':q.b.length?q.b.length+' balasan':'Balas'}</u></span></button>${o?`<div class="tb">${q.b.map(b=>`<div class="bl"><p>${esc(b.t)}</p><small>${b.n}, ${b.k} ${b.c?CT:''}</small></div>`).join('')}${f('b-'+q.id,'Balasanmu','Bantu jawab, pelan-pelan saja','Kirim balasan')}</div>`:''}</li>`}).join('')}</ul>${f('t-'+m.id,L.length?'Punya pertanyaan lain?':'Pertanyaanmu','Bagian mana yang bikin bingung?','Kirim pertanyaan')}</section>`};
ACT.bukaT=k=>{P.buka[k]=!P.buka[k];lukis()};
const kirim=k=>{const t=(P.tulis[k]||'').trim(),m=cur();
 if(k==='robot'){if(t.length<3){P.err='robot';return lukisSheet()}return ACT.robotTanya(t)}
 if(t.length<5){P.err=k;return lukis()}P.err='';
 akun_(k[0]==='t'?'Biar kamu dikabari kalau ada yang jawab. Tulisanmu nggak hilang.':'Biar balasanmu ada namanya. Tulisanmu nggak hilang.',()=>{const L=daftarT(m);if(k[0]==='t'){const id='n'+L.length;L.push({id,t,n:'Kamu',k:m.jj,b:[]});P.buka[m.id+id]=false}else L.find(q=>'b-'+q.id===k).b.push({t,n:'Kamu',k:m.jj});P.tulis[k]='';lukis();toast('Terkirim.')})};
// tutor for this topic: same rule as the booking flow (soonest free hour, then rating)
const guru=m=>TUTORS.filter(t=>t.mapel===m.mapel&&t.kelas.includes(m.jj)&&t.next).sort((a,b)=>ord.cepat(a,b)||b.rating-a.rating),cocok=m=>guru(m)[0];
const pesanUrl=(m,t,at)=>'../prototype-booking/d.html?'+new URLSearchParams({tutor:t.id,pilih:at.join('-'),materi:m.nama,mapel:m.mapel,jenjang:m.jj});
const ajak=(m,h,c='sek',z=.42,cy=.5)=>{const t=cocok(m),at=first(t),n=guru(m).length;return`<section class="ajak ${t.w}"><div class="aj-f">${poster(t,z,cy)}</div><div class="aj-i"><h2>${h||`Bahas ini bareng ${t.nama}.`}</h2><p class="aj-k">“${t.kata}”</p><p class="aj-s">${star(t)}<span class="price"><b>${rp(t.harga)}</b> <small>1 jam</small></span></p><a class="${c} pesan" href="${pesanUrl(m,t,at)}">Pesan ${t.nama} ${kapan(at)}</a>${n>1?`<a class="lain" href="../prototype-find-tutor/d.html?${new URLSearchParams({mapel:m.mapel,jenjang:m.jj})}">Lihat ${n} tutor ${m.mapel} ${m.jj}</a>`:''}</div></section>`};
// practice state per lesson. a = first answer per question, which is what counts
const lat=m=>P.lat[m.id]??={a:[],c:[],i:0,selesai:false},benar=m=>lat(m).a.filter((x,i)=>x===m.soal[i][2]).length;
const catat=m=>{lat(m).selesai=true;P.skor[m.id]={b:benar(m),n:m.soal.length,s:P.akun}};
const ulang=m=>{delete P.lat[m.id]};
const puji=(b,n)=>b===n?'Semua benar!':b/n>=.6?'Dikit lagi.':'Belum nyantol, wajar.';
const lemah=m=>[...new Set(m.soal.map((s,i)=>lat(m).a[i]===s[2]?-1:s[4]).filter(x=>x>=0))].sort();
const skorTag=m=>P.skor[m.id]?`<em class="ct">${P.skor[m.id].b} dari ${P.skor[m.id].n} benar</em>`:'';
const simpanSkor=m=>P.skor[m.id]?.s?'<p class="kecil">Skor tersimpan di Sesi Saya.</p>':btn('skor',m.id,'Simpan skor','teks');
ACT.skor=id=>akun_('Skormu masuk ke Sesi Saya, jadi kamu bisa lihat perkembangannya.',()=>{P.skor[id].s=true;lukis();toast('Skor tersimpan.')});
const simpanK=(k,c='sek')=>btn('koleksi',k.id,P.simpan[k.id]?'Tersimpan':'Simpan koleksi',c,`aria-pressed="${!!P.simpan[k.id]}"`);
ACT.koleksi=id=>{if(P.simpan[id]){P.simpan[id]=0;lukis();return toast('Koleksi dilepas.')}akun_('Koleksi yang kamu simpan muncul paling atas di Belajar.',()=>{P.simpan[id]=1;lukis();toast('Koleksi tersimpan.')})};
const opsi=(s,pick,st)=>`<div class="ops" role="group" aria-label="Pilihan jawaban">${s[1].map((o,j)=>{const[k,off]=st(j);return btn('jawab',pick(j),`<i>${k==='ya'?'✓':k==='no'?'✕':'ABCD'[j]}</i><span>${esc(o)}</span>`,'op '+k,`${off?'disabled':''} aria-pressed="${k==='on'||k==='no'||k==='ya'}"`)}).join('')}</div>`;
// search: lesson names, subjects and words from the lessons
const temu=q=>{q=q.trim().toLowerCase();return ML.filter(m=>(m.nama+' '+m.mapel+' '+m.jj+' '+m.kunci).toLowerCase().includes(q))};
const cariBox=()=>`<label class="search">${svg('cari')}<input type="search" data-mem="q" value="${esc(P.q)}" placeholder="Cari materi atau topik" aria-label="Cari materi atau topik"></label>`;
const baris=(m,x={})=>link(keM(m,x),`<b>${m.nama}</b><span>${skorTag(m)}${m.mapel}, ${m.menit} menit</span>`,'brs');
const hasilCari=()=>{const L=temu(P.q);return`<section class="hc"><h2>${L.length?L.length+' materi':`Nggak ketemu “${esc(P.q)}”.`}</h2>${L.length?L.map(m=>baris(m)).join(''):'<p>Coba kata lain, misalnya “segitiga” atau “hujan”.</p>'}</section>`};
// TryOut: one runner for all variants. No feedback until the end.
const soalTO=j=>{const L=ML.filter(m=>m.jj===j),o=[];for(let q=0;q<5;q++)for(const m of L)if(o.length<20)o.push({m,s:m.soal[q]});return o};
const viewTO=()=>{const j=JENJANG.includes(S.j)?S.j:'SMP',t=P.to[j],Q=soalTO(j),n=ML.filter(m=>m.jj===j).length;
 if(!t)return`<div class="to blue"><div class="to-in"><h1>TryOut ${j}</h1><p class="to-l">20 soal campuran dari ${n} materi ${j}. Tanpa batas waktu, dan nilainya baru keluar di akhir.</p>${btn('toMulai',j,'Mulai TryOut','cta')}<p class="kecil">Mau pemanasan dulu? Kerjakan latihan di tiap materi.</p></div><b class="to-n" aria-hidden="true">20</b></div>`;
 const isi=t.a.filter(x=>x!=null).length;
 if(t.selesai){const b=Q.filter((q,i)=>t.a[i]===q.s[2]).length,per=ML.filter(m=>m.jj===j).map(m=>{const x=Q.map((q,i)=>q.m===m?+(t.a[i]===q.s[2]):-1).filter(v=>v>=0);return{m,b:x.reduce((a,c)=>a+c,0),n:x.length}}).sort((a,b)=>a.b/a.n-b.b/b.n),w=per[0];
  return`<div class="to sky hsl"><div class="to-in"><h1>${b} dari 20</h1><p class="to-l">${w.b<w.n?`Paling banyak lepas di ${w.m.nama}. Mulai dari situ.`:'Semua benar. Nggak ada yang perlu diulang.'}</p>${w.b<w.n?link(keM(w.m),'Buka '+w.m.nama,'cta'):link({},'Kembali ke Belajar','cta')}<div class="jalan">${t.s?'<p class="kecil">Skor tersimpan di Sesi Saya.</p>':btn('toSimpan',j,'Simpan skor','teks')}${btn('toUlang',j,'Ulangi TryOut','teks')}</div></div><ul class="per">${per.map(x=>`<li>${link(keM(x.m),`<b>${x.m.nama}</b><span>${x.b} dari ${x.n}</span>`,'brs')}</li>`).join('')}</ul></div>${w.b<w.n?ajak(w.m):''}`}
 const q=Q[t.i],last=t.i===19;
 return`<div class="to blue jln"><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="20" aria-valuenow="${t.i+1}" aria-label="Soal"><i style="width:${(t.i+1)*5}%"></i></div><div class="to-q"><p>Soal ${t.i+1} dari 20</p><h1>${esc(q.s[0])}</h1></div>${opsi(q.s,x=>x,x=>[t.a[t.i]===x?'on':'',0])}<div class="to-f">${btn('toGeser','-1','Sebelumnya','sek put',t.i?'':'disabled')}${last?btn('toSelesai',j,isi<20?`Lihat nilai, ${20-isi} kosong`:'Lihat nilai','cta'):btn('toGeser','1',t.a[t.i]==null?'Lewati':'Lanjut','cta')}</div></div>`};
const TO=()=>P.to[JENJANG.includes(S.j)?S.j:'SMP'];
ACT.toMulai=j=>{P.to[j]={a:[],i:0};lukis(1)};ACT.toUlang=j=>{delete P.to[j];lukis(1)};ACT.toGeser=n=>{TO().i+=+n;lukis(1)};ACT.toSelesai=j=>{TO().selesai=true;lukis(1)};
ACT.toSimpan=j=>akun_('Nilai TryOut masuk ke Sesi Saya.',()=>{P.to[j].s=1;lukis();toast('Skor tersimpan.')});
const tryLink=(j,c='')=>link({p:'tryout',j},`<b>TryOut ${j}</b><span>20 soal campuran</span>`,c);
ACT.jawab=v=>{if(S.p==='tryout'){const t=TO();t.a[t.i]=+v;return lukis()}JAWAB(v)};
// events
addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(a&&!e.ctrlKey&&!e.metaKey){e.preventDefault();return go(Object.fromEntries(new URLSearchParams(a.getAttribute('href'))),a.hasAttribute('data-rep'))}
 if(e.target.id==='sh')return tutup_();const b=e.target.closest('[data-do]');if(b)ACT[b.dataset.do]?.(b.dataset.v||'',b)});
addEventListener('input',e=>{const k=e.target.dataset.mem;if(!k)return;if(k==='q'){P.q=e.target.value;return lukis()}P.tulis[k]=e.target.value});
addEventListener('submit',e=>{e.preventDefault();kirim(e.target.dataset.form)});
$('#sh').addEventListener('close',()=>{SHT=null});
// ?hasil=3 jumps to a result with three right, for the switcher
const mulai=()=>{if(S.hasil!=null&&cur()){const m=cur();lat(m).a=m.soal.map((s,i)=>i<+S.hasil?s[2]:(s[2]+1)%4);lat(m).i=4;catat(m);delete S.hasil;history.replaceState(0,'',url({...S}))}lukis(1)};
