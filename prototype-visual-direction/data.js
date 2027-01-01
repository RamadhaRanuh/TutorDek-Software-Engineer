// PROTOTYPE: same content for all three directions. Reviews, session counts and
// photo assignments are samples; the demo content ticket decides the real ones.
const TUTORS=[
 {id:'anita',nama:'Anita',full:'Anita Frens Hatipuan',mapel:'Matematika',kelas:['SMA'],rating:'4,8',ulasan:32,sesi:140,harga:85,kata:'Rumus nggak usah dihafal. Kita cari asalnya dulu.',slot:[9,11,14,16,19],cut:1},
 {id:'bella',nama:'Bella',full:'Bella Sihombing',mapel:'Fisika',kelas:['SMA'],rating:'4,7',ulasan:21,sesi:96,harga:90,kata:'Gaya dan gerak, pakai contoh dari jalanan.',slot:[10,13,15,18],cut:1},
 {id:'dessy',nama:'Dessy',full:'Dessy Sariwati',mapel:'Matematika',kelas:['SMP'],rating:'4,8',ulasan:27,sesi:118,harga:70,kata:'Pelan-pelan saja, yang penting kamu paham.',slot:[9,11,14,16,19],cut:1},
 {id:'rizky',nama:'Rizky',full:'Rizky Pratama',mapel:'Biologi',kelas:['SMA'],rating:'4,6',ulasan:14,sesi:62,harga:80,kata:'Biologi itu cerita. Aku bantu kamu ceritain ulang.',slot:[9,13,16,19]},
 {id:'ulil',nama:'Ulil',full:'Ulil Farauzi',mapel:'Mandarin',kelas:['SMP','SMA'],rating:'4,7',ulasan:18,sesi:75,harga:95,kata:'Mulai dari ngobrol, baru ke tulisan.',slot:[10,14,18]}];
const MATERI=[['Perbandingan','Matematika','SMP',8],['Koordinat Kartesius','Matematika','SMP',8],['Teorema Pythagoras','Matematika','SMP',8],['Gerak lurus','Fisika','SMA',10]];
const LANGKAH=[['Pilih pelajaran','Mapel dan kelas kamu.'],['Pilih tutor','Yang paling cocok ada di atas.'],['Pilih jam','Satu sesi, satu jam.'],['Selesai','Sesinya masuk ke Sesi Saya.']];
const MAPEL=['Matematika','Fisika','Biologi','Mandarin'];
const HARI=['Sab','Min','Sen','Sel','Rab','Kam','Jum']; // 2-8 Januari 2027
const free=(t,d)=>t.slot.filter((s,i)=>(i*3+d*5+TUTORS.indexOf(t))%4);
const jam=s=>String(s).padStart(2,'0')+'.00';
const rp=n=>'Rp'+n+'.000';
const next=t=>'Besok '+jam(free(t,0)[0]);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LOGO='<a class="logo" href="#"><svg viewBox="0 0 38 39" fill="currentColor" aria-hidden="true"><path d="M33.2 25.8V16.5L20.5 23.4q-1.5.8-3 0L4.1 16.1q-1.6-1.4 0-2.7L17.5 6.1q1.5-.8 3 0l15.1 8.2q.8.5.8 1.4v10.1q0 1.6-1.6 1.6t-1.6-1.6ZM17.5 32.9 9.6 28.6q-1.7-1-1.7-2.8v-6l9 4.9q2.1 1.2 4.2 0l9-4.9v6q0 1.8-1.7 2.8l-7.9 4.3q-1.5.8-3 0Z"/></svg>TutorDek.</a>';
const ICON={cari:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',belajar:'<path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2Zm0 0v14"/>',sesi:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4"/>',akun:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-6 8-6s7 1 8 6"/>'};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const HEAD=`<header>${LOGO}<nav class="wide"><a href="#tutor">Cari Tutor</a><a href="#belajar">Belajar</a><a href="#">Sesi Saya</a></nav><div class="wide auth"><a href="#">Masuk</a><a href="#" class="daftar">Daftar</a></div><a class="acc" href="#" aria-label="Akun">${svg('akun')}</a></header>`;
const TABS=`<nav class="tabs"><a href="#tutor">${svg('cari')}Cari Tutor</a><a href="#belajar">${svg('belajar')}Belajar</a><a href="#">${svg('sesi')}Sesi Saya</a></nav>`;
const FOOT=`<footer>${LOGO}<p>Ini demo. Tutor, ulasan, dan pembayarannya contoh.</p><a href="#">Tentang demo ini</a></footer>`;
const opts=(a,s)=>a.map(x=>`<option${x===s?' selected':''}>${x}</option>`).join('');
const pick=(m,k)=>TUTORS.filter(t=>(!m||t.mapel===m)&&(!k||t.kelas.includes(k)));
if(new URLSearchParams(location.search).has('card'))document.documentElement.classList.add('solo');
addEventListener('DOMContentLoaded',()=>{if(document.documentElement.classList.contains('solo'))document.body.classList.add('only')});
addEventListener('click',e=>{if(e.target.closest('a[href="#"]'))e.preventDefault()});
addEventListener('keydown',e=>{if(/^Arrow(Left|Right)$/.test(e.key)&&!e.target.matches('input,select,textarea'))parent.postMessage(e.key,'*')});
