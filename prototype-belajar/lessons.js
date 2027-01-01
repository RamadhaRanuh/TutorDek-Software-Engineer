// PROTOTYPE, throwaway. Content for 15 lessons, in the same order as MATERI in ../prototype-find-tutor/data.js.
// From the app today (tutordek/content.py), word for word: the sections of 11 lessons and the first two questions of each.
// DRAFTS written for this prototype: lessons marked baru:1, every question after the first two (all five when baru), the big key lines, sample questions.
// bagian: [heading, text, key line]. soal: [question, options, right index, why, section that explains it].
const ISI=[
{id:'bilangan-bulat',menit:10,kunci:'bilangan bulat negatif positif integer tambah garis suhu',bagian:[
 ['Kenali garis bilangan','Bilangan bulat meliputi bilangan negatif, nol, dan positif. Pada garis bilangan, angka yang lebih ke kanan selalu lebih besar. Contohnya, -2 lebih besar daripada -5.','-5 < -2'],
 ['Penjumlahan dan pengurangan','Mulai dari angka pertama. Menambah angka positif berarti bergerak ke kanan; menguranginya berarti bergerak ke kiri. Contoh: -3 + 5 = 2, karena kita bergerak lima langkah ke kanan dari -3.','-3 + 5 = 2'],
 ['Coba sendiri','Suhu pagi adalah -2°C dan naik 7°C. Suhu akhirnya 5°C. Untuk memeriksa jawaban, gambarkan tujuh langkah ke kanan pada garis bilangan.','-2 + 7 = 5']],soal:[
 ['Berapa hasil -3 + 5?',['-8','2','8','-2'],1,'Dari -3, bergerak lima langkah ke kanan sampai 2.',1],
 ['Bilangan mana yang paling besar?',['-9','-1','0','4'],3,'4 berada paling kanan pada garis bilangan.',0],
 ['Berapa hasil 2 - 6?',['-4','4','8','-8'],0,'Dari 2, bergerak enam langkah ke kiri sampai -4.',1],
 ['Suhu -4°C naik 6°C. Jadi berapa?',['-10°C','10°C','2°C','-2°C'],2,'Enam langkah ke kanan dari -4 berhenti di 2.',2],
 ['Mana yang lebih besar daripada -3?',['-7','-5','-4','-1'],3,'Cuma -1 yang ada di sebelah kanan -3.',0]]},
{id:'pecahan',menit:10,baru:1,kunci:'pecahan pembilang penyebut setengah seperempat potong',bagian:[
 ['Satu dibagi rata','Pecahan menunjukkan bagian dari satu benda utuh yang dibagi sama besar. Angka bawah disebut penyebut: berapa potong semuanya. Angka atas disebut pembilang: berapa potong yang diambil. Martabak dipotong 4 dan kamu makan 1, artinya kamu makan 1/4.','1/4'],
 ['Pecahan senilai','Nilai pecahan tetap sama kalau pembilang dan penyebut dikalikan angka yang sama. 1/2 sama dengan 2/4, dan sama juga dengan 4/8. Potongannya lebih banyak, tapi ukurannya lebih kecil.','1/2 = 2/4'],
 ['Menjumlahkan pecahan','Kalau penyebutnya sama, jumlahkan pembilangnya saja: 1/5 + 2/5 = 3/5. Kalau penyebutnya beda, samakan dulu. 1/2 + 1/4 menjadi 2/4 + 1/4 = 3/4.','1/2 + 1/4 = 3/4']],soal:[
 ['Martabak dipotong 8, kamu makan 3. Berapa bagian yang kamu makan?',['8/3','3/8','5/8','3/5'],1,'Tiga potong diambil dari delapan potong: 3/8.',0],
 ['Mana yang senilai dengan 1/2?',['2/3','1/4','3/6','2/5'],2,'Pembilang dan penyebut 1/2 sama-sama dikali 3 jadi 3/6.',1],
 ['Berapa 2/7 + 3/7?',['5/7','5/14','6/7','1/7'],0,'Penyebutnya sama, jadi cukup 2 + 3 = 5.',2],
 ['Di pecahan 4/9, angka 9 disebut ...',['pembilang','hasil','sisa','penyebut'],3,'Angka bawah adalah penyebut.',0],
 ['Berapa 1/2 + 1/4?',['2/6','3/4','1/6','2/4'],1,'Ubah 1/2 jadi 2/4, lalu 2/4 + 1/4 = 3/4.',2]],
 contoh:['Kak Reni bilang penyebutnya harus sama dulu. Kenapa nggak boleh langsung 1/2 + 1/4 = 2/6?','Arka','SD','Coba gambar. Setengah martabak saja sudah lebih besar dari 2/6, padahal belum ditambah apa-apa. Jadi pasti salah.','Nadia','SD']},
{id:'siklus-air',menit:8,kunci:'air sains hujan siklus evaporasi kondensasi awan uap',bagian:[
 ['Penguapan','Panas matahari mengubah air cair menjadi uap. Proses ini disebut evaporasi. Air dari laut, danau, dan sungai dapat menguap.','Evaporasi'],
 ['Awan dan hujan','Uap air mendingin dan menjadi titik air melalui kondensasi. Titik-titik air membentuk awan. Saat cukup berat, air turun sebagai presipitasi, misalnya hujan.','Kondensasi'],
 ['Kembali ke bumi','Air hujan meresap ke tanah atau mengalir ke sungai dan laut. Siklus ini berulang dan membantu menjaga ketersediaan air.','Lalu ulang']],soal:[
 ['Perubahan uap air menjadi titik air disebut ...',['evaporasi','kondensasi','pembakaran','pembekuan'],1,'Kondensasi terjadi ketika uap air mendingin.',1],
 ['Sumber energi utama siklus air adalah ...',['bulan','matahari','angin saja','tanah'],1,'Panas matahari mendorong penguapan.',0],
 ['Hujan adalah contoh ...',['evaporasi','kondensasi','presipitasi','penyerapan'],2,'Presipitasi berarti air turun dari awan.',1],
 ['Awan terbentuk dari ...',['titik-titik air','asap','debu saja','angin'],0,'Uap yang mendingin jadi titik air, lalu berkumpul jadi awan.',1],
 ['Setelah hujan turun, airnya ...',['hilang','jadi matahari','berhenti di awan','meresap atau mengalir ke laut'],3,'Dari tanah, sungai, dan laut, siklusnya mulai lagi.',2]]},
{id:'inggris-dasar',menit:8,baru:1,kunci:'inggris english hello name sapaan angka benda this these',bagian:[
 ['Menyapa dan kenalan','Hello berarti halo. Good morning dipakai di pagi hari. Untuk menyebut nama, bilang My name is, lalu namamu. Contoh: Hello! My name is Arka.','Hello!'],
 ['Satu benda, banyak benda','Untuk satu benda, pakai a atau an: a book, an apple. Kalau lebih dari satu, kebanyakan kata ditambah -s: two books, three apples.','two books'],
 ['Menunjuk benda','This is dipakai untuk satu benda yang dekat: This is a pencil. These are dipakai untuk beberapa benda yang dekat: These are pencils.','This is ...']],soal:[
 ['Sapaan yang pas di pagi hari adalah ...',['Good night','Good morning','Goodbye','Thank you'],1,'Morning berarti pagi.',0],
 ['Lengkapi: My ___ is Arka.',['book','hello','name','morning'],2,'My name is berarti namaku.',0],
 ['Lengkapi: I have two ___.',['books','book','a book','an book'],0,'Bukunya dua, jadi ditambah -s.',1],
 ['Mana yang benar?',['a apple','an book','a two apple','an apple'],3,'Apple diawali bunyi vokal, jadi pakai an.',1],
 ['Lengkapi: ___ are pencils.',['This','These','A','My'],1,'Pensilnya lebih dari satu, jadi pakai these.',2]]},
{id:'aljabar',menit:12,kunci:'aljabar algebra persamaan variabel linear ruas',bagian:[
 ['Apa itu variabel?','Variabel adalah simbol untuk nilai yang belum diketahui. Dalam x + 3 = 8, x mewakili angka yang membuat persamaan benar.','x + 3 = 8'],
 ['Jaga keseimbangan','Lakukan operasi yang sama pada kedua ruas. Dari x + 3 = 8, kurangi kedua ruas dengan 3 sehingga x = 5. Dari 2x = 10, bagi kedua ruas dengan 2 sehingga x = 5.','x = 5'],
 ['Periksa solusi','Masukkan hasil kembali ke persamaan awal. Untuk 3x + 2 = 14, x = 4 memberi 3 × 4 + 2 = 14, sehingga jawabannya benar.','3 × 4 + 2 = 14']],soal:[
 ['Jika 2x + 4 = 12, berapa x?',['2','4','6','8'],1,'Kurangi 4 dari kedua ruas lalu bagi 2: x = 4.',1],
 ['Manakah yang merupakan variabel?',['7','+','x','='],2,'x adalah simbol yang mewakili nilai.',0],
 ['Jika x - 5 = 9, berapa x?',['4','-4','45','14'],3,'Tambah 5 di kedua ruas: x = 14.',1],
 ['Jika 3x = 21, berapa x?',['7','18','24','63'],0,'Bagi kedua ruas dengan 3.',1],
 ['Apakah x = 3 cocok untuk 4x + 1 = 13?',['Nggak, hasilnya 12','Ya, hasilnya 13','Nggak, hasilnya 8','Nggak bisa dicek'],1,'4 × 3 + 1 = 13, jadi cocok.',2]]},
{id:'perbandingan',menit:8,kunci:'perbandingan rasio ratio senilai harga',bagian:[
 ['Menyederhanakan rasio','Rasio 6 : 9 dapat disederhanakan dengan membagi kedua bilangan dengan 3 menjadi 2 : 3. Urutan bilangan pada rasio perlu dipertahankan.','6 : 9 = 2 : 3'],
 ['Perbandingan senilai','Jika dua buku berharga Rp10.000, enam buku dengan harga satuan sama berharga Rp30.000. Ketika jumlah buku dikalikan tiga, harganya juga dikalikan tiga.','× 3, × 3']],soal:[
 ['Bentuk sederhana 8 : 12 adalah ...',['2 : 3','3 : 2','1 : 3','4 : 3'],0,'Bagi 8 dan 12 dengan 4.',0],
 ['Tiga pensil Rp6.000. Enam pensil seharga ...',['Rp3.000','Rp6.000','Rp9.000','Rp12.000'],3,'Jumlah pensil dan harga dikalikan dua.',1],
 ['Ada 10 apel dan 15 jeruk. Rasio apel ke jeruk?',['3 : 2','2 : 3','5 : 1','10 : 5'],1,'Urutannya apel dulu: 10 : 15 = 2 : 3.',0],
 ['Dua liter bensin cukup untuk 80 km. Lima liter untuk ...',['160 km','85 km','200 km','400 km'],2,'Satu liter 40 km, jadi lima liter 200 km.',1],
 ['Mana yang sama dengan 3 : 5?',['6 : 10','5 : 3','6 : 8','9 : 10'],0,'Kedua bilangan dikali 2.',0]]},
{id:'koordinat-kartesius',menit:8,kunci:'koordinat kartesius cartesian sumbu kuadran titik',bagian:[
 ['Pasangan koordinat','Titik (x, y) menyatakan posisi terhadap titik asal (0, 0). x menunjukkan arah horizontal dan y menunjukkan arah vertikal. Titik (3, 2) berada tiga satuan ke kanan dan dua satuan ke atas.','(3, 2)'],
 ['Kuadran','Kuadran I memiliki x dan y positif. Di kuadran II x negatif dan y positif. Di kuadran III keduanya negatif. Di kuadran IV x positif dan y negatif.','I, II, III, IV']],soal:[
 ['Titik (4, -2) berada pada kuadran ...',['I','II','III','IV'],3,'x positif dan y negatif menunjukkan kuadran IV.',1],
 ['Koordinat titik asal adalah ...',['(1, 1)','(0, 0)','(-1, 0)','(0, 1)'],1,'Titik asal adalah perpotongan kedua sumbu.',0],
 ['Dari titik asal, 2 ke kiri dan 5 ke atas. Kamu di ...',['(-2, 5)','(2, 5)','(5, -2)','(-5, 2)'],0,'Ke kiri berarti x negatif, ke atas berarti y positif.',0],
 ['Titik (-3, -7) ada di kuadran ...',['I','II','III','IV'],2,'Keduanya negatif, jadi kuadran III.',1],
 ['Di titik (6, 1), angka 6 menunjukkan ...',['arah vertikal','nomor kuadran','jarak ke (1, 1)','arah horizontal'],3,'Angka pertama adalah x, arah horizontal.',0]]},
{id:'teorema-pythagoras',menit:15,kunci:'pythagoras segitiga triangle siku hipotenusa tangga rumus',bagian:[
 ['Segitiga siku-siku','Teorema Pythagoras berlaku pada segitiga yang memiliki sudut 90°. Sisi di depan sudut siku-siku disebut hipotenusa dan merupakan sisi terpanjang.','90°'],
 ['Rumus dan contoh','Jika a dan b adalah sisi siku-siku dan c adalah hipotenusa, a² + b² = c². Untuk a = 3 dan b = 4, c² = 9 + 16 = 25 sehingga c = 5.','a² + b² = c²'],
 ['Gunakan dengan tepat','Tangga bersandar pada dinding. Kaki tangga berjarak 6 meter dari dinding dan puncaknya 8 meter di atas tanah. Panjang tangga adalah √(36 + 64) = 10 meter.','√(36 + 64) = 10']],soal:[
 ['Sisi siku-siku 6 dan 8. Berapa hipotenusanya?',['10','12','14','48'],0,'6² + 8² = 100, sehingga c = 10.',1],
 ['Pythagoras berlaku pada segitiga ...',['semua jenis','sama sisi','siku-siku','tumpul'],2,'Syaratnya adalah satu sudut sebesar 90°.',0],
 ['Hipotenusa adalah sisi yang ...',['paling pendek','di depan sudut 90°','selalu mendatar','sama dengan a + b'],1,'Hipotenusa ada di depan sudut siku-siku dan paling panjang.',0],
 ['Hipotenusanya 13 dan satu sisinya 5. Sisi yang lain?',['8','18','10','12'],3,'13² - 5² = 169 - 25 = 144, dan akarnya 12.',1],
 ['Tangga 10 meter, kakinya 6 meter dari dinding. Setinggi apa puncaknya?',['4 meter','8 meter','16 meter','12 meter'],1,'10² - 6² = 100 - 36 = 64, jadi tingginya 8 meter.',2]],
 contoh:['Kalau yang dicari bukan hipotenusa, rumusnya tetap sama?','Farel','SMP','Rumusnya sama, tinggal dibalik. Kuadrat hipotenusa dikurangi kuadrat sisi yang kamu tahu, baru diakar.','Mika','SMP']},
{id:'simple-present',menit:10,kunci:'english inggris present grammar verb does kebiasaan',bagian:[
 ['Kebiasaan dan fakta','Simple present digunakan untuk kebiasaan dan fakta. Contoh: I study every day. The sun rises in the east.','every day'],
 ['He, she, it','Tambahkan -s atau -es pada kata kerja untuk he, she, dan it. I read menjadi she reads. I go menjadi he goes.','she reads'],
 ['Pertanyaan dan negasi','Gunakan do atau does. Do you study? Does she study? Pada pertanyaan dengan does, study tidak memakai -s. Negasi: She does not study on Sunday.','Does she study?']],soal:[
 ['Pilih kalimat yang benar.',['She read daily.','She reads daily.','She reading daily.','She do reads daily.'],1,'Subjek she memakai kata kerja reads.',1],
 ['Lengkapi: Does he ___ here?',['works','working','work','worked'],2,'Setelah does, gunakan bentuk dasar work.',2],
 ['Lengkapi: He ___ to school by bus.',['goes','go','going','gone'],0,'Untuk he, go menjadi goes.',1],
 ['Simple present dipakai untuk ...',['kejadian kemarin','rencana besok saja','yang sudah selesai','kebiasaan dan fakta'],3,'Kebiasaan dan fakta memakai simple present.',0],
 ['Bentuk negatif: They play football.',['They not play football.','They do not play football.','They does not play football.','They plays not football.'],1,'They memakai do not.',2]],
 contoh:['Kenapa “Does she studies?” salah? Kan subjeknya she.','Alya','SMP','Huruf s-nya sudah pindah ke does. Jadi study balik ke bentuk dasar.','Sekar','SMP']},
{id:'sapaan-mandarin',menit:8,kunci:'mandarin sapaan nihao pinyin xiexie nada hanzi',bagian:[
 ['Sapaan','你好 ditulis nǐ hǎo dalam pinyin dan berarti halo. 谢谢 (xièxie) berarti terima kasih. 再见 (zàijiàn) berarti sampai jumpa.','你好'],
 ['Pinyin dan nada','Pinyin membantu membaca bunyi bahasa Mandarin. Tanda di atas vokal menandai nada. Nada dapat membedakan makna, sehingga perlu dilatih bersama pelafalan.','谢谢'],
 ['Latihan kecil','Coba tulis percakapan singkat: Nǐ hǎo! Nǐ hǎo! Xièxie. Zàijiàn. Bacalah perlahan sambil memperhatikan tanda nada.','再见']],soal:[
 ['Xièxie berarti ...',['halo','sampai jumpa','terima kasih','selamat malam'],2,'谢谢 (xièxie) berarti terima kasih.',0],
 ['Pinyin membantu membaca ...',['bunyi bahasa','nomor atom','persamaan','jarak'],0,'Pinyin adalah sistem penulisan bunyi.',1],
 ['Kamu mau pamit. Bilang apa?',['Nǐ hǎo','Xièxie','Pinyin','Zàijiàn'],3,'再见 (zàijiàn) berarti sampai jumpa.',0],
 ['你好 dibaca ...',['xièxie','nǐ hǎo','zàijiàn','hǎo nǐ'],1,'你好 ditulis nǐ hǎo dan berarti halo.',0],
 ['Tanda di atas vokal pinyin menunjukkan ...',['nada','jumlah huruf','arti kata','tanda tanya'],0,'Nada bisa membedakan makna.',1]]},
{id:'fungsi-kuadrat',menit:15,baru:1,kunci:'fungsi kuadrat parabola akar diskriminan puncak grafik',bagian:[
 ['Bentuk umumnya','Fungsi kuadrat ditulis f(x) = ax² + bx + c, dengan a tidak sama dengan 0. Grafiknya berbentuk parabola. Kalau a positif, parabola terbuka ke atas. Kalau a negatif, terbuka ke bawah.','ax² + bx + c'],
 ['Titik potong','Parabola memotong sumbu x saat f(x) = 0. Untuk x² - 5x + 6 = 0, faktornya (x - 2)(x - 3), jadi x = 2 atau x = 3. Banyaknya titik potong terlihat dari diskriminan, D = b² - 4ac.','D = b² - 4ac'],
 ['Titik puncak','Sumbu simetri ada di x = -b/2a. Untuk f(x) = x² - 4x + 1, sumbunya x = 2. Nilai di sana f(2) = 4 - 8 + 1 = -3, jadi puncaknya (2, -3).','x = -b/2a']],soal:[
 ['Grafik f(x) = -2x² + 3 terbuka ke ...',['atas','bawah','kanan','kiri'],1,'a = -2, negatif, jadi terbuka ke bawah.',0],
 ['Akar dari x² - 5x + 6 = 0 adalah ...',['1 dan 6','-2 dan -3','2 dan 3','5 dan 6'],2,'(x - 2)(x - 3) = 0.',1],
 ['Diskriminan x² + 2x + 5 adalah ...',['-16','16','24','-20'],0,'2² - 4 × 1 × 5 = 4 - 20 = -16.',1],
 ['Kalau D = 0, parabola menyentuh sumbu x di ...',['dua titik','nggak ada titik','tiga titik','satu titik'],3,'D = 0 berarti akarnya kembar, jadi cuma satu titik.',1],
 ['Sumbu simetri f(x) = x² - 6x + 2 adalah ...',['x = 6','x = 3','x = -3','x = 2'],1,'-b/2a = 6/2 = 3.',2]],
 contoh:['Diskriminan negatif artinya grafiknya nggak ada?','Keisha','SMA','Grafiknya tetap ada, cuma nggak menyentuh sumbu x. Semuanya di atas atau semuanya di bawah.','Raka','SMA']},
{id:'inggris-sma',menit:12,baru:1,kunci:'inggris english opini opinion although because esai argumen',bagian:[
 ['Menyatakan pendapat','Mulai dengan I think, I believe, atau In my opinion. Setelah itu beri alasan dengan because. Contoh: In my opinion, schools should start later because students need more sleep.','In my opinion,'],
 ['Menghubungkan ide','However menunjukkan pertentangan di antara dua kalimat. Although menggabungkan pertentangan dalam satu kalimat: Although it was raining, we kept playing. Therefore menunjukkan akibat.','However,'],
 ['Menutup argumen','Akhiri dengan ringkasan pendek, misalnya In conclusion. Jangan menambah alasan baru di penutup. Cukup ulangi pendapatmu dengan kata yang berbeda.','In conclusion,']],soal:[
 ['Mana yang dipakai untuk menyatakan pendapat?',['In conclusion','In my opinion','However','Therefore'],1,'In my opinion berarti menurutku.',0],
 ['Lengkapi: I like this book ___ it is funny.',['however','although','therefore','because'],3,'Lucu adalah alasannya, jadi pakai because.',0],
 ['Lengkapi: ___ it was late, she kept studying.',['Although','Because','Therefore','In conclusion'],0,'Ada pertentangan dalam satu kalimat, jadi pakai although.',1],
 ['Therefore menunjukkan ...',['pertentangan','contoh','akibat','waktu'],2,'Therefore berarti oleh karena itu.',1],
 ['Apa yang sebaiknya nggak ada di penutup?',['Ringkasan','Alasan baru','Pendapatmu','In conclusion'],1,'Penutup merangkum, bukan menambah alasan.',2]]},
{id:'gerak-lurus',menit:12,kunci:'fisika gerak kecepatan kelajuan jarak waktu velocity perpindahan satuan',bagian:[
 ['Jarak dan waktu','Kelajuan rata-rata adalah total jarak dibagi total waktu. Untuk perjalanan 120 km selama 2 jam, kelajuannya 60 km/jam.','120 : 2 = 60'],
 ['Kecepatan berbeda dari kelajuan','Kecepatan memperhatikan arah perpindahan, sedangkan kelajuan hanya besarnya. Berjalan kembali ke titik awal menghasilkan perpindahan nol, walaupun jarak yang ditempuh tidak nol.','Arah penting'],
 ['Satuan','Satuan SI kelajuan adalah meter per sekon. Untuk mengubah km/jam menjadi m/s, bagi dengan 3,6. Jadi 36 km/jam sama dengan 10 m/s.','km/jam : 3,6']],soal:[
 ['Jarak 100 m ditempuh dalam 20 s. Kelajuannya?',['2 m/s','5 m/s','20 m/s','2000 m/s'],1,'100 dibagi 20 sama dengan 5 m/s.',0],
 ['36 km/jam sama dengan ...',['1 m/s','3,6 m/s','10 m/s','36 m/s'],2,'Bagi 36 dengan 3,6.',2],
 ['Lari satu putaran 400 m, balik ke garis awal. Perpindahannya?',['0 m','400 m','200 m','800 m'],0,'Titik awal dan akhirnya sama.',1],
 ['Kelajuan 15 m/s selama 4 s. Berapa jaraknya?',['19 m','3,75 m','11 m','60 m'],3,'Jarak = 15 × 4 = 60 m.',0],
 ['Bedanya kecepatan dan kelajuan: kecepatan punya ...',['satuan','arah','waktu','jarak'],1,'Kecepatan memperhatikan arah.',1]],
 contoh:['Speedometer motor itu nunjukin kecepatan atau kelajuan?','Putra','SMA','Kelajuan. Dia nggak peduli kamu lagi ke utara atau ke selatan.','Nisa','SMA']},
{id:'sel',menit:10,kunci:'biologi sel cell nukleus mitokondria ribosom kloroplas membran organel',bagian:[
 ['Bagian utama sel','Membran sel membatasi sel dan mengatur pertukaran zat. Sitoplasma adalah tempat banyak reaksi berlangsung. Pada sel eukariotik, nukleus menyimpan sebagian besar informasi genetik.','Nukleus'],
 ['Organel','Mitokondria berperan dalam menghasilkan ATP melalui respirasi sel. Ribosom menyusun protein. Kloroplas pada sel tumbuhan menjalankan fotosintesis.','Mitokondria'],
 ['Tumbuhan dan hewan','Sel tumbuhan memiliki dinding sel dan biasanya vakuola besar. Sel hewan tidak memiliki dinding sel. Keduanya memiliki membran sel dan ribosom.','Dinding sel']],soal:[
 ['Organel yang menyusun protein adalah ...',['ribosom','vakuola','dinding sel','kloroplas'],0,'Ribosom adalah tempat sintesis protein.',1],
 ['Fotosintesis berlangsung di ...',['nukleus','kloroplas','membran','ribosom'],1,'Kloroplas mengandung pigmen untuk fotosintesis.',1],
 ['Apa yang ada di sel tumbuhan tapi nggak di sel hewan?',['membran sel','ribosom','sitoplasma','dinding sel'],3,'Sel hewan nggak punya dinding sel.',2],
 ['Informasi genetik sel eukariotik sebagian besar ada di ...',['vakuola','membran','nukleus','ribosom'],2,'Nukleus menyimpan sebagian besar informasi genetik.',0],
 ['Mitokondria menghasilkan ...',['ATP','pigmen','dinding sel','air hujan'],0,'ATP dihasilkan lewat respirasi sel.',1]]},
{id:'struktur-atom',menit:10,kunci:'kimia atom proton neutron elektron isotop massa',bagian:[
 ['Partikel penyusun','Inti atom berisi proton bermuatan positif dan neutron netral. Elektron bermuatan negatif berada di sekitar inti.','+ 0 -'],
 ['Nomor atom','Nomor atom adalah jumlah proton. Atom netral memiliki jumlah elektron sama dengan jumlah proton. Karbon bernomor atom 6 memiliki 6 proton.','6 proton = C'],
 ['Nomor massa','Nomor massa adalah jumlah proton ditambah neutron. Jika atom memiliki 6 proton dan 8 neutron, nomor massanya 14. Isotop memiliki jumlah proton sama dan neutron berbeda.','6 + 8 = 14']],soal:[
 ['Nomor atom ditentukan oleh jumlah ...',['neutron','proton','proton + neutron','kulit'],1,'Jumlah proton menentukan unsur.',1],
 ['6 proton dan 8 neutron memberi nomor massa ...',['2','6','8','14'],3,'Nomor massa = 6 + 8 = 14.',2],
 ['Partikel bermuatan negatif adalah ...',['elektron','proton','neutron','inti'],0,'Elektron bermuatan negatif dan ada di sekitar inti.',0],
 ['Atom netral punya 11 proton. Elektronnya ada ...',['0','22','11','12'],2,'Di atom netral, jumlah elektron sama dengan proton.',1],
 ['Dua isotop dari unsur yang sama berbeda di jumlah ...',['proton','neutron','nomor atom','muatan inti'],1,'Protonnya sama, neutronnya beda.',2]]}];
const ML=ISI.map((l,i)=>({...l,nama:MATERI[i][0],mapel:MATERI[i][1],jj:MATERI[i][2],i})),ML_=id=>ML.find(l=>l.id===id);
const KOL=[
{id:'langkah-pertama',nama:'Langkah Pertama',jj:'SD',w:'peach',ket:'Empat materi buat mulai: angka, air, dan kata pertama.',isi:['bilangan-bulat','pecahan','siklus-air','inggris-dasar']},
{id:'siap-belajar-smp',nama:'Siap Belajar SMP',jj:'SMP',w:'sky',ket:'Matematika SMP, dari x sampai segitiga.',isi:['aljabar','perbandingan','koordinat-kartesius','teorema-pythagoras']},
{id:'eksplorasi-sains-sma',nama:'Eksplorasi Sains SMA',jj:'SMA',w:'blue',ket:'Gerak, kehidupan, dan materi.',isi:['gerak-lurus','sel','struktur-atom']},
{id:'bahasa-baru',nama:'Bahasa Baru',jj:'SMP',w:'peach',ket:'Inggris dan Mandarin, dari nol.',isi:['simple-present','sapaan-mandarin']}];
const KOL_=id=>KOL.find(k=>k.id===id);
