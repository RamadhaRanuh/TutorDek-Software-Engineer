// PROTOTYPE, throwaway. Settled facts (names, levels, prices) come from the demo content ticket.
// Pitches, intros, reviews and free hours are drafts. Five photos stand in for twelve people.
const F={anita:[.73,.25,.30,1],bella:[.445,.13,.20,1],dessy:[.525,.17,.23,1],rizky:[.51,.28,.27,0],ulil:[.5,.45,.5,0]};
const r=(n,k,b,s)=>({n,k,b,s});
const TUTORS=[
{id:'reni',nama:'Reni',mapel:'Matematika',kelas:['SD'],harga:65,th:4,studi:'Pendidikan Guru Sekolah Dasar',kota:'Jakarta',cara:['Online','Offline'],slot:[9,11,14,16],foto:'bella',flip:1,w:'peach',
 kata:'Berhitung sambil main, tahu-tahu sudah paham.',kenal:'Halo, aku Reni. Aku paling suka momen waktu kamu bilang “oh, gitu doang?”. Kita mulai dari benda di sekitar, baru pindah ke angka.',
 ajar:['Pakai benda di rumah buat berhitung','Soal pendek, istirahat sebentar, lanjut lagi','Kamu yang jelasin ulang di akhir sesi'],
 ulasan:[r('Nadia','SD',5,'Kak Reni pakai uang koin buat jelasin bilangan negatif. Lucu dan gampang diingat.'),r('Arka','SD',5,'Pecahannya digambar jadi martabak. Aku jadi tahu kenapa penyebutnya harus sama.'),r('Salsa','SD',4,'Seru, tapi waktu soal cerita agak kecepetan.'),r('Gilang','SD',4,'Sabar waktu aku salah terus di pengurangan.')]},
{id:'dessy',nama:'Dessy',mapel:'Matematika',kelas:['SMP'],harga:70,th:4,studi:'Pendidikan Matematika',kota:'Jakarta',cara:['Online','Offline'],slot:[9,11,14,16,19],foto:'dessy',w:'sky',
 kata:'Pelan-pelan saja, yang penting kamu paham.',kenal:'Aku Dessy. Dulu aku juga takut sama aljabar, jadi aku tahu persis di bagian mana biasanya macet. Nggak ada pertanyaan yang terlalu gampang di sesiku.',
 ajar:['Cari dulu langkah yang bikin kamu macet','Satu konsep, tiga contoh, baru latihan','Catatan rapi dikirim ke ruang belajar'],
 ulasan:[r('Nadia','SMP',5,'Akhirnya ngerti kenapa pindah ruas itu tandanya berubah. Dijelasin pakai timbangan.'),r('Farel','SMP',5,'Pythagoras dicoba langsung ke tangga di rumah. Kena banget.'),r('Citra','SMP',4,'Enak diajak ngobrol. Latihannya boleh lebih banyak.'),r('Yoga','SMP',5,'Aku salah gambar kuadran tiga kali dan Kak Dessy tetap santai.'),r('Mika','SMP',5,'Catatannya rapi, aku pakai lagi buat belajar sendiri.')]},
{id:'kirana',nama:'Kirana',mapel:'Matematika',kelas:['SMP','SMA'],harga:80,th:3,studi:'Pendidikan Matematika',kota:'Jakarta',cara:['Online','Offline'],slot:[11,14,16,19],foto:'ulil',w:'blue',
 kata:'Satu soal, tiga cara. Kamu pilih yang paling enak.',kenal:'Hai, aku Kirana. Aku senang cari jalan lain buat soal yang sama. Kalau satu cara nggak masuk, kita coba yang berikutnya.',
 ajar:['Bandingkan beberapa cara mengerjakan','Gambar grafiknya dulu, hitung belakangan','Tutup sesi dengan satu soal menantang'],ulasan:[]},
{id:'anita',nama:'Anita',mapel:'Matematika',kelas:['SMA'],harga:85,th:6,studi:'Pendidikan Matematika',kota:'Jakarta',cara:['Online','Offline'],slot:[9,11,14,16,19],foto:'anita',w:'sky',
 kata:'Rumus nggak usah dihafal. Kita cari asalnya dulu.',kenal:'Aku Anita, dan aku pelupa soal rumus. Makanya aku selalu cari asalnya. Begitu tahu dari mana datangnya, kamu bisa bikin ulang sendiri kapan saja.',
 ajar:['Turunkan rumusnya bareng dari nol','Kamu yang pegang pena, aku yang nanya','Bahas kenapa jawaban salah bisa kelihatan benar'],
 ulasan:[r('Raka','SMA',5,'Rumus abc diturunin dari nol bareng-bareng. Sekarang kalau lupa aku bisa bikin lagi.'),r('Tania','SMA',5,'Kak Anita banyak nanya balik. Awalnya capek, lama-lama jadi kepikiran sendiri.'),r('Bagus','SMA',4,'Penjelasannya dalam. Buat yang mau cepat, mungkin terasa lama.'),r('Keisha','SMA',5,'Baru kali ini aku ngerti arti diskriminan di grafiknya.'),r('Dimas','SMA',5,'Aku disuruh jelasin ulang di akhir. Ketahuan deh bagian yang belum paham.')]},
{id:'maya',nama:'Maya',mapel:'Inggris',kelas:['SD','SMP','SMA'],harga:70,th:4,studi:'Pendidikan Bahasa Inggris',kota:'Jakarta',cara:['Online'],slot:[9,11,14,16,19],foto:'anita',flip:1,w:'peach',
 kata:'Ngomong dulu, grammar-nya nyusul.',kenal:'Hi, aku Maya! Di sesiku kamu bakal banyak ngomong. Salah itu bagus, karena dari situ kita tahu mau benerin apa.',
 ajar:['Mulai dengan ngobrol lima menit','Grammar dibahas dari kalimatmu sendiri','Main peran: pesan makan, kenalan, presentasi'],
 ulasan:[r('Alya','SMP',5,'Lima menit pertama cuma ngobrol soal kucing, eh ternyata itu latihan simple present.'),r('Rafi','SD',4,'Main tebak benda pakai bahasa Inggris. Seru.'),r('Intan','SMA',5,'Presentasiku dilatih dua kali dan dikasih tahu kata yang sering salah ucap.'),r('Bayu','SMP',4,'Banyak ngomongnya, aku yang pemalu perlu waktu.')]},
{id:'fransiska',nama:'Fransiska',mapel:'Inggris',kelas:['SMP','SMA'],harga:75,th:3,studi:'Pendidikan Bahasa Inggris',kota:'Jakarta',cara:['Online','Offline'],slot:[9,14,16],foto:'dessy',flip:1,w:'sky',
 kata:'Lagu favoritmu bisa jadi bahan belajar.',kenal:'Aku Fransiska. Bawa lagu, film, atau gim yang kamu suka, nanti kita bongkar bahasanya bareng-bareng.',
 ajar:['Belajar dari lagu dan film pilihanmu','Kumpulin kata baru di satu daftar','Tulis tiga kalimat sebelum sesi selesai'],
 ulasan:[r('Sekar','SMP',5,'Bedah lirik lagu buat belajar do dan does. Nempel terus di kepala.'),r('Reza','SMA',4,'Daftar katanya berguna. Kadang ngobrol lagunya kepanjangan.'),r('Lala','SMP',5,'Tulisanku dikoreksi satu-satu, dijelasin juga kenapanya.')]},
{id:'bima',nama:'Bima',mapel:'Sains',kelas:['SD'],harga:65,th:3,studi:'Pendidikan IPA',kota:'Bandung',cara:['Online'],slot:[9,11,14,16,19],foto:'rizky',flip:1,w:'blue',
 kata:'Kita bikin hujan di dalam gelas.',kenal:'Halo, aku Bima. Siapkan gelas, air, dan rasa penasaran. Kita coba dulu, baru cari tahu kenapa bisa begitu.',
 ajar:['Percobaan kecil dari barang di dapur','Tebak dulu, baru buktikan','Gambar hasilnya di papan'],ulasan:[]},
{id:'bella',nama:'Bella',mapel:'Fisika',kelas:['SMA'],harga:90,th:5,studi:'Pendidikan Fisika',kota:'Bandung',cara:['Online'],slot:[10,13,15,18],foto:'bella',w:'peach',
 kata:'Gaya dan gerak, pakai contoh dari jalanan.',kenal:'Aku Bella. Fisika itu ada di motor yang ngerem, di bola yang melambung, di lift yang mulai naik. Kita mulai dari situ, angkanya belakangan.',
 ajar:['Ceritakan kejadiannya sebelum menghitung','Cek satuan di setiap langkah','Tebak hasilnya, lalu bandingkan'],
 ulasan:[r('Putra','SMA',5,'Beda jarak dan perpindahan dijelasin pakai rute ojek. Langsung kebayang.'),r('Nisa','SMA',4,'Kebiasaan cek satuan itu nolong banget.'),r('Joshua','SMA',5,'Soal GLB yang kelihatan serem ternyata cuma dua langkah.'),r('Wulan','SMA',4,'Jelas, tapi koneksi sempat putus sebentar.')]},
{id:'ditto',nama:'Ditto',mapel:'Fisika',kelas:['SMA'],harga:100,th:7,studi:'Pendidikan Fisika',kota:'Jakarta',cara:['Online','Offline'],slot:[9,11,14,16,19],foto:'rizky',w:'blue',
 kata:'Gambar dulu soalnya, baru hitung.',kenal:'Aku Ditto. Hampir semua soal fisika jadi lebih gampang kalau sudah digambar. Gambarku jelek, jadi kamu nggak perlu malu.',
 ajar:['Setiap soal dimulai dari sketsa','Pilah mana yang diketahui dan dicari','Ulangi soal yang sama dengan angka baru'],
 ulasan:[r('Hana','SMA',5,'Semua soal digambar dulu. Aku jadi nggak asal masukin rumus.'),r('Ilham','SMA',5,'Gambarnya memang jelek, tapi sangat membantu.'),r('Vina','SMA',5,'Diulang pakai angka lain sampai aku bisa sendiri.'),r('Aldo','SMA',5,'Tegas soal satuan, tapi tetap asyik.'),r('Mega','SMA',4,'Bagus. Harganya paling tinggi, jadi aku ambil pas perlu saja.'),r('Satria','SMA',5,'Grafik kecepatan-waktu akhirnya masuk akal.')]},
{id:'rizky',nama:'Rizky',mapel:'Biologi',kelas:['SMA'],harga:80,th:4,studi:'Pendidikan Biologi',kota:'Surabaya',cara:['Online'],slot:[9,13,16,19],foto:'rizky',flip:1,w:'blue',
 kata:'Biologi itu cerita. Aku bantu kamu ceritain ulang.',kenal:'Aku Rizky. Sel itu seperti kota kecil: ada pembangkit, ada pabrik, ada penjaga gerbang. Kalau ceritanya nyambung, istilahnya ikut nempel.',
 ajar:['Ubah istilah jadi tokoh dalam cerita','Gambar sel dari ingatan, lalu cek','Bikin kartu tanya jawab bareng'],
 ulasan:[r('Dinda','SMA',5,'Mitokondria jadi pembangkit listrik kota. Nggak bakal lupa.'),r('Fikri','SMA',4,'Ceritanya seru. Aku minta ringkasan di akhir dan dikasih.'),r('Ayu','SMA',4,'Disuruh gambar sel dari ingatan, susah tapi berguna.')]},
{id:'olive',nama:'Olive',mapel:'Kimia',kelas:['SMA'],harga:80,th:3,studi:'Pendidikan Kimia',kota:'Bandung',cara:['Online'],slot:[9,13,16,19],foto:'bella',w:'sky',
 kata:'Atom itu kecil. Takutnya jangan besar-besar.',kenal:'Halo, aku Olive. Kimia kelihatan rumit karena kita nggak bisa lihat bendanya. Jadi kita bikin modelnya dulu, pakai apa saja yang ada.',
 ajar:['Bikin model atom dari benda kecil','Baca tabel periodik seperti peta','Latihan singkat di tengah sesi'],
 ulasan:[r('Kevin','SMA',4,'Model atom dari kancing baju. Kreatif.'),r('Rani','SMA',5,'Sekarang bisa baca nomor massa tanpa bingung.'),r('Tegar','SMA',3,'Materinya jelas, tapi mulainya telat beberapa menit.'),r('Shinta','SMA',5,'Isotop akhirnya paham setelah dibandingin satu-satu.')]},
{id:'ulil',nama:'Ulil',mapel:'Mandarin',kelas:['SMP'],harga:95,th:5,studi:'Pendidikan Bahasa Mandarin',kota:'Jakarta',cara:['Online'],slot:[10,14,18],foto:'ulil',flip:1,w:'blue',
 kata:'Mulai dari ngobrol, baru ke tulisan.',kenal:'Nǐ hǎo, aku Ulil. Di sesi pertama kamu sudah bisa menyapa dan kenalan. Hanzi-nya kita cicil sambil jalan.',
 ajar:['Dengar dan tirukan nadanya dulu','Tulis hanzi sedikit demi sedikit','Percakapan pendek di setiap sesi'],
 ulasan:[r('Cindy','SMP',5,'Nada ketiga dilatih sambil gerakin tangan. Membantu banget.'),r('Rio','SMP',4,'Sesi pertama langsung bisa kenalan.'),r('Michelle','SMP',5,'Koreksinya halus, aku jadi berani ngomong.')]}];
const MATERI=[['Bilangan bulat','Matematika','SD'],['Pecahan','Matematika','SD'],['Siklus air','Sains','SD'],['Bahasa Inggris dasar','Inggris','SD'],['Aljabar','Matematika','SMP'],['Perbandingan','Matematika','SMP'],['Koordinat Kartesius','Matematika','SMP'],['Teorema Pythagoras','Matematika','SMP'],['Simple present','Inggris','SMP'],['Sapaan Mandarin','Mandarin','SMP'],['Fungsi kuadrat','Matematika','SMA'],['Bahasa Inggris SMA','Inggris','SMA'],['Gerak lurus','Fisika','SMA'],['Sel','Biologi','SMA'],['Struktur atom','Kimia','SMA']];
const MAPEL=['Matematika','Inggris','Sains','Fisika','Biologi','Kimia','Mandarin'],JENJANG=['SD','SMP','SMA'];
const HARI=[['Besok',2,'Sabtu','Sab'],['Min',3,'Minggu','Min'],['Sen',4,'Senin','Sen'],['Sel',5,'Selasa','Sel'],['Rab',6,'Rabu','Rab'],['Kam',7,'Kamis','Kam'],['Jum',8,'Jumat','Jum']]; // 2-8 Jan 2027
const WAKTU={pagi:[8,11],siang:[11,15],sore:[15,18],malam:[18,21]};
TUTORS.forEach((t,i)=>{t.i=i;t.n=t.ulasan.length;t.rating=t.n?t.ulasan.reduce((a,u)=>a+u.b,0)/t.n:0;t.cut=F[t.foto][3];
 t.free=HARI.map((_,d)=>t.slot.filter((s,j)=>(j*3+d*5+i*2)%4&&(d*2+i)%7));t.next=t.free.map((f,d)=>f.length?[d,f[0]]:0).find(Boolean)});
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const jam=h=>String(h).padStart(2,'0')+'.00',rp=n=>'Rp'+n+'.000',koma=n=>n.toFixed(1).replace('.',',');
const kapan=([d,h])=>(d?HARI[d][2]:'besok')+' '+jam(h);
const star=t=>t.n?`<span class="star"><b>★ ${koma(t.rating)}</b> <small>${t.n} ulasan</small></span>`:'<span class="star"><b>Baru di TutorDek</b></span>';
// face crop: z = face height as a share of the box, cy = where its centre sits
const face=(t,z=.5,cy=.5)=>{const[x,y,h]=F[t.foto];return`<span class="ph ${t.flip?'flip':''}"><img src="img/${t.foto}.webp" alt="Foto ${t.nama}" style="height:${z/h*100}%;top:${cy*100}%;transform:translate(${-x*100}%,${-y*100}%)"></span>`};
const poster=(t,z=.3,cy=.52)=>t.cut?face(t,z,cy):`<span class="ph full ${t.flip?'flip':''}"><img src="img/${t.foto}.webp" alt="Foto ${t.nama}"></span>`;
// state lives in the URL, as the pages ticket decided
const S=Object.fromEntries(new URLSearchParams(location.search));
const href=p=>'?'+new URLSearchParams(Object.entries({...S,...p}).filter(([,v])=>v!==''&&v!=null));
const fits=(t,s)=>(!s.mapel||t.mapel===s.mapel)&&(!s.jenjang||t.kelas.includes(s.jenjang))&&(!s.cara||t.cara.includes(s.cara))&&times(t,s).length>0;
const times=(t,s=S)=>t.free.flatMap((f,d)=>s.hari&&+s.hari!==d?[]:f.filter(h=>!s.waktu||(h>=WAKTU[s.waktu][0]&&h<WAKTU[s.waktu][1])).map(h=>[d,h]));
const first=t=>times(t)[0]||t.next;
const ord={cocok:(a,b)=>(b.rating||4.4)-(a.rating||4.4)||a.next[0]-b.next[0],cepat:(a,b)=>first(a)[0]*24+first(a)[1]-first(b)[0]*24-first(b)[1],murah:(a,b)=>a.harga-b.harga};
function cari(){let s={...S},materi;const q=(S.q||'').trim().toLowerCase();let L=TUTORS;
 if(q){const n=L.filter(t=>t.nama.toLowerCase().includes(q)||t.mapel.toLowerCase().includes(q));if(n.length)L=n;else{materi=MATERI.find(m=>m[0].toLowerCase().includes(q));L=materi?L.filter(t=>t.mapel===materi[1]&&t.kelas.includes(materi[2])):[]}}
 const list=L.filter(t=>fits(t,s)).sort(ord[S.urut||'cocok']);let near=[],why='';
 if(!list.length){const sains=['Sains','Fisika','Biologi','Kimia'];const a=TUTORS.filter(t=>fits(t,{mapel:S.mapel,jenjang:S.jenjang}));
  if(q&&!L.length){why=`Nggak ketemu “${S.q}”.`;near=TUTORS.slice().sort(ord.cocok).slice(0,3)}
  else if(a.length){why=`Belum ada yang kosong ${S.hari?HARI[S.hari][2]:''} ${S.waktu||''}${S.cara?' untuk sesi '+S.cara.toLowerCase():''}.`.replace(/ +/g,' ').replace(' .','.');near=a}
  else{why=`Belum ada tutor ${S.mapel||''} untuk ${S.jenjang||'pilihan ini'}.`;near=TUTORS.filter(t=>t.kelas.includes(S.jenjang)&&(sains.includes(S.mapel)?sains.includes(t.mapel):1)).sort(ord.cocok).slice(0,3);if(!near.length)near=TUTORS.filter(t=>t.mapel===S.mapel)}}
 return{list,near,why,materi}}
const judul=n=>`${n} tutor${S.mapel?' '+S.mapel:''}${S.jenjang?' '+S.jenjang:''}`;
const materiLink=m=>m?`<a class="ml" href="#">Lagi belajar <b>${m[0]}</b>? Baca materinya dulu, gratis.</a>`:'';
// shared chrome
const LOGO='<a class="logo" href="#"><svg viewBox="0 0 38 39" fill="currentColor" aria-hidden="true"><path d="M33.2 25.8V16.5L20.5 23.4q-1.5.8-3 0L4.1 16.1q-1.6-1.4 0-2.7L17.5 6.1q1.5-.8 3 0l15.1 8.2q.8.5.8 1.4v10.1q0 1.6-1.6 1.6t-1.6-1.6ZM17.5 32.9 9.6 28.6q-1.7-1-1.7-2.8v-6l9 4.9q2.1 1.2 4.2 0l9-4.9v6q0 1.8-1.7 2.8l-7.9 4.3q-1.5.8-3 0Z"/></svg>TutorDek.</a>';
const ICON={cari:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',belajar:'<path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2Zm0 0v14"/>',sesi:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4"/>',akun:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-6 8-6s7 1 8 6"/>',filter:'<path d="M4 7h10m4 0h2M4 17h2m4 0h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',back:'<path d="m14 5-7 7 7 7"/>'};
const svg=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const HEAD=()=>`<header>${S.tutor?`<a class="acc" href="${href({tutor:'',jam:'',pilih:''})}" aria-label="Kembali">${svg('back')}</a>`:''}${LOGO}<nav class="wide"><a href="#" class="on">Cari Tutor</a><a href="#">Belajar</a><a href="#">Sesi Saya</a></nav><div class="wide auth"><a href="#">Masuk</a><a href="#" class="daftar">Daftar</a></div><a class="acc" href="#" aria-label="Akun">${svg('akun')}</a></header>`;
const TABS=`<nav class="tabs"><a href="#" class="on">${svg('cari')}Cari Tutor</a><a href="#">${svg('belajar')}Belajar</a><a href="#">${svg('sesi')}Sesi Saya</a></nav>`;
const FOOT=`<footer>${LOGO}<p>Ini demo. Tutor, ulasan, dan pembayarannya contoh.</p><a href="#">Tentang demo ini</a></footer>`;
const opts=(a,s,all)=>`<option value="">${all}</option>`+a.map(x=>`<option${x===s?' selected':''}>${x}</option>`).join('');
const sel=(k,a,all)=>`<select data-k="${k}" aria-label="${all}">${opts(a,S[k],all)}</select>`;
const searchBox=()=>`<label class="search">${svg('cari')}<input data-k="q" type="search" value="${(S.q||'').replace(/"/g,'&quot;')}" placeholder="Nama atau topik" aria-label="Cari nama tutor atau topik"></label>`;
const nf=()=>['hari','waktu','cara'].filter(k=>S[k]).length;
const filterBtn=()=>`<button class="fbtn" data-sheet>${svg('filter')}<span>Filter</span>${nf()?`<b>${nf()}</b>`:''}</button>`;
const applied=(ks=['q','mapel','jenjang','hari','waktu','cara'])=>{const a=ks.filter(k=>S[k]);return a.length?`<div class="applied">${a.map(k=>`<button data-set="${k}" data-v="" aria-label="Hapus ${k}">${k==='hari'?HARI[S.hari][2]:S[k][0].toUpperCase()+S[k].slice(1)} ✕</button>`).join('')}</div>`:''};
const chips=(k,a)=>`<div class="chips">${a.map(([v,l])=>`<button data-set="${k}" data-v="${S[k]===v?'':v}" aria-pressed="${S[k]===v}">${l}</button>`).join('')}</div>`;
const sheet=()=>`<h2>Filter</h2><h3>Hari</h3>${chips('hari',HARI.map((h,i)=>[String(i),i?h[2]:'Besok']))}<h3>Jam</h3>${chips('waktu',[['pagi','Pagi, sebelum 11'],['siang','Siang, 11 sampai 15'],['sore','Sore, 15 sampai 18'],['malam','Malam, setelah 18']])}<h3>Cara belajar</h3>${chips('cara',[['Online','Online'],['Offline','Ketemu langsung']])}<button class="cta" data-close>Lihat ${cari().list.length} tutor</button>`;
const ulas=(t,n=3)=>t.n?`<p class="note">Ulasan contoh untuk demo ini</p><ul class="rev">${t.ulasan.map((u,i)=>`<li${i>=n?' hidden':''}><p>${u.s}</p><div><b>${u.n}, ${u.k}</b><span aria-label="${u.b} dari 5 bintang">${'★'.repeat(u.b)}<i>${'★'.repeat(5-u.b)}</i></span><em>Contoh</em></div></li>`).join('')}</ul>${t.n>n?`<button class="more" data-more>Lihat semua ${t.n} ulasan</button>`:''}`:`<p class="new">${t.nama} baru di TutorDek, jadi belum ada ulasan. Kamu bisa jadi yang pertama.</p>`;
const materi=t=>MATERI.filter(m=>m[1]===t.mapel&&t.kelas.includes(m[2]));
const cara=t=>t.cara.length>1?`Online atau ketemu langsung di ${t.kota}`:'Online';
const chosen=t=>{if(S.pilih){const[d,h]=S.pilih.split('-').map(Number);if(t.free[d]?.includes(h))return[d,h]}return first(t)};
const jadwal=(t,day)=>{const c=chosen(t),d=day??(S.lihat!=null?+S.lihat:c[0]);return`<div class="days">${HARI.map((h,i)=>`<button data-day="${i}" aria-pressed="${i===d}" ${t.free[i].length?'':'class="none"'}><small>${h[3]}</small><b>${h[1]}</b></button>`).join('')}</div><div class="slots">${t.free[d].length?t.free[d].map(h=>`<button data-slot="${d}-${h}" aria-pressed="${c[0]===d&&c[1]===h}">${jam(h)}</button>`).join(''):`<p>${HARI[d][2]} penuh. Coba hari lain.</p>`}</div>`};
const pesan=(t,at,c='cta')=>`<button class="${c}" data-book="${t.id}" data-at="${at.join('-')}">Pesan ${kapan(at)}</button>`;
let app;const run=f=>{app=f;draw()};
function draw(){const y=scrollY;const t=TUTORS.find(x=>x.id===S.tutor);document.body.className=t?'prof':'list';$('#app').innerHTML=app(t);if($('dialog').open)$('dialog').innerHTML=sheet();try{history.replaceState(0,'',href({}))}catch{}parent.postMessage({S},'*');scrollTo(0,y)}
const toast=m=>{const e=$('#toast');e.textContent=m;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',3500)};
document.write('<div id="app"></div><dialog></dialog><div id="toast" role="status"></div>');
addEventListener('click',e=>{const c=s=>e.target.closest(s);let b;
 if(c('a[href="#"]')){e.preventDefault();return toast('Di luar prototipe ini.')}
 if(b=c('[data-book]')){const[d,h]=b.dataset.at.split('-');return location.href=`../prototype-booking/${S.bk||'d'}.html?`+new URLSearchParams({tutor:b.dataset.book,pilih:`${d}-${h}`,...(S.mapel&&S.jenjang?{jenjang:S.jenjang}:{}),...(S.cara?{cara:S.cara}:{}),...(S.kasus?{kasus:S.kasus}:{})})}
 if(b=c('[data-set]')){const k=b.dataset.set;S[k]=b.dataset.v;delete S.sel;return draw()}
 if(b=c('[data-clear]')){['q','mapel','jenjang','hari','waktu','cara','sel'].forEach(k=>delete S[k]);return draw()}
 if(b=c('[data-day]')){S.lihat=b.dataset.day;return draw()}
 if(b=c('[data-slot]')){S.pilih=b.dataset.slot;S.lihat=S.pilih.split('-')[0];return draw()}
 if(b=c('[data-sel]')){e.preventDefault();S.sel=b.dataset.sel;delete S.pilih;delete S.lihat;return draw()}
 if(c('[data-sheet]')){$('dialog').innerHTML=sheet();return $('dialog').showModal()}
 if(c('[data-close]')||e.target.matches('dialog'))return $('dialog').close();
 if(b=c('[data-more]')){$$('.rev li',b.parentNode).forEach(l=>l.hidden=false);b.remove()}});
addEventListener('change',e=>{const k=e.target.dataset.k;if(k){S[k]=e.target.value;delete S.sel;draw()}});
addEventListener('keydown',e=>{if(/^Arrow(Left|Right)$/.test(e.key)&&!e.target.matches('input,select,textarea'))parent.postMessage({key:e.key},'*')});
