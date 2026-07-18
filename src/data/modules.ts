import type { LearningModule, LessonSection, TopicId } from '../types'

const section = (id:string,title:string,lead:string,paragraphs:string[],formulas:string[],example:LessonSection['example'],pitfall:string): LessonSection => ({id,title,lead,paragraphs,formulas,example,pitfall})

export const modules: LearningModule[] = [
  {
    id:'vektor',order:1,title:'Vektor & Operasi Matriks',shortTitle:'Vektor',icon:'↗',color:'#1f6feb',sourceSlides:'Motivasi dan slide 1–14',
    description:'Bangun bahasa dasar aljabar linear: skalar, vektor, matriks, dimensi, transpose, dan kombinasi linear.',
    objectives:['Membedakan skalar, vektor, dan matriks','Melakukan operasi yang kompatibel','Membaca vektor sebagai daftar dan arah'],
    demo:{kind:'vektor',title:'Laboratorium penjumlahan vektor',instruction:'Geser komponen u dan v. Perhatikan diagonal jajargenjang yang membentuk u + v.'},
    sections:[
      section('bahasa','Skalar, vektor, dan matriks','Dari satu angka menuju tabel transformasi.',[
        'Skalar adalah satu bilangan. Vektor adalah daftar terurut yang dapat dibaca sebagai fitur data atau panah. Matriks menyusun bilangan dalam baris dan kolom.',
        'Dimensi bukan hiasan: ukuran menentukan operasi apa yang sah. Vektor kolom dengan n entri berada di Rⁿ; matriks m×n memetakan Rⁿ ke Rᵐ.'
      ],['x\\in\\mathbb R,\\quad \\mathbf v\\in\\mathbb R^n,\\quad A\\in\\mathbb R^{m\\times n}'],{title:'Membaca ukuran',prompt:'A memiliki 3 baris dan 2 kolom.',steps:['Tulis A ∈ R^{3×2}.','A menerima vektor berdimensi 2 dan menghasilkan vektor berdimensi 3.']},'Jangan menukar “banyak data” dengan orientasi baris/kolom; selalu tulis ukuran.'),
      section('operasi','Operasi dasar','Operasi vektor dan matriks dilakukan secara terstruktur.',[
        'Penjumlahan hanya berlaku untuk objek berukuran sama. Perkalian skalar mengubah setiap komponen.',
        'Transpose menukar baris menjadi kolom. Karena itu matriks m×n berubah menjadi n×m.'
      ],['(A+B)_{ij}=A_{ij}+B_{ij}','(A^T)_{ij}=A_{ji}'],{title:'Kombinasi linear',prompt:'Hitung 2u−v untuk u=(2,−1), v=(1,3).',steps:['2u=(4,−2).','2u−v=(3,−5).']},'Penjumlahan matriks tidak memakai aturan baris-kali-kolom; itu aturan perkalian.'),
      section('kombinasi','Kombinasi linear dan span','Koefisien memberi resep untuk mencampur arah.',[
        'Ekspresi c₁v₁+⋯+cₖvₖ disebut kombinasi linear. Semua hasil yang mungkin membentuk span.',
        'Gagasan ini menjadi jembatan menuju column space, basis, dan sistem Ax=b.'
      ],['\\operatorname{span}\\{v_1,\\ldots,v_k\\}=\\{c_1v_1+\\cdots+c_kv_k\\}'],{title:'Membentuk target',prompt:'e₁ dan e₂ adalah basis standar R².',steps:['Setiap (a,b) dapat ditulis ae₁+be₂.','Jadi span{e₁,e₂}=R².']},'Satu vektor nol tidak menambah arah baru pada span.')
    ]
  },
  {
    id:'dot',order:2,title:'Dot Product & Embedding',shortTitle:'Dot product',icon:'⌁',color:'#16a3b6',sourceSlides:'Slide 8–21 dan checkpoint 3',
    description:'Ukur panjang, jarak, sudut, dan kemiripan data menggunakan dot product serta Gram matrix.',
    objectives:['Menghitung dot product dan norm','Menafsirkan tanda dot product','Mengukur cosine similarity embedding'],
    demo:{kind:'dot',title:'Sudut dan cosine similarity',instruction:'Ubah sudut v. Nilai cosine bergerak dari 1 (searah) ke −1 (berlawanan).'},
    sections:[
      section('dot-product','Dot product','Satu bilangan merangkum keselarasan dua vektor.',[
        'Dot product mengalikan komponen seposisi lalu menjumlahkannya. Hasil positif menandakan sudut lancip, nol siku-siku, dan negatif tumpul.',
        'Secara geometri, dot product juga sama dengan hasil kali norm dan cosine sudut.'
      ],['u^Tv=\\sum_i u_iv_i=\\|u\\|\\,\\|v\\|\\cos\\theta'],{title:'Cek ortogonal',prompt:'u=(1,2), v=(2,−1).',steps:['uᵀv=1(2)+2(−1)=0.','Kedua vektor nonnol dan ortogonal.']},'Dot product menghasilkan skalar, bukan vektor.'),
      section('norm-jarak','Norm dan jarak','Panjang dan jarak berasal dari dot product.',[
        'Norm Euclidean adalah akar dari dot product vektor dengan dirinya. Jarak dua titik adalah norm selisihnya.',
        'Normalisasi membagi vektor dengan norm agar panjangnya satu dan hanya arah yang tersisa.'
      ],['\\|v\\|_2=\\sqrt{v^Tv}','d(u,v)=\\|u-v\\|_2'],{title:'Tripel Pythagoras',prompt:'v=(3,4).',steps:['vᵀv=9+16=25.','‖v‖=5.']},'Norm tidak pernah negatif; norm nol hanya untuk vektor nol.'),
      section('cosine','Embedding dan cosine similarity','Kemiripan arah sering lebih penting daripada besar nilai.',[
        'Embedding merepresentasikan objek seperti kata, gambar, atau artikel sebagai vektor fitur.',
        'Cosine similarity mengabaikan skala. Nilai 1 berarti searah, 0 ortogonal, dan −1 berlawanan.'
      ],['\\operatorname{cosim}(u,v)=\\frac{u^Tv}{\\|u\\|\\|v\\|}'],{title:'Skala tidak mengubah cosine',prompt:'v=2u dengan u nonnol.',steps:['uᵀ(2u)=2‖u‖².','Penyebut juga 2‖u‖², sehingga cosine=1.']},'Cosine similarity tidak terdefinisi jika salah satu vektor nol.'),
      section('gram','Gram matrix','Semua dot product dapat dihitung sekaligus.',[
        'Jika baris X adalah vektor data, G=XXᵀ berisi dot product antarbaris. Diagonalnya adalah norm kuadrat.',
        'Gram matrix simetris dan positive semidefinite.'
      ],['G_{ij}=x_i^Tx_j,\\quad G_{ii}=\\|x_i\\|^2'],{title:'Baca tanpa perkalian penuh',prompt:'Untuk G=XXᵀ, cari G₂₂.',steps:['Ambil baris kedua x₂.','Hitung x₂ᵀx₂.']},'Pastikan apakah vektor data disimpan sebagai baris atau kolom sebelum memilih XXᵀ atau XᵀX.')
    ]
  },
  {
    id:'transformasi',order:3,title:'Perkalian & Transformasi',shortTitle:'Transformasi',icon:'⌗',color:'#2e8b57',sourceSlides:'Slide 15–33 dan checkpoint 2',
    description:'Lihat matriks melalui pandangan baris, kolom, dan mesin transformasi linear.',
    objectives:['Memeriksa kompatibilitas ukuran','Menghitung Ax melalui baris dan kolom','Memahami komposisi transformasi'],
    demo:{kind:'transformasi',title:'Mesin transformasi grid',instruction:'Ubah empat entri matriks. Amati bagaimana basis dan seluruh grid ikut berpindah.'},
    sections:[
      section('ukuran','Aturan ukuran','Ukuran dalam harus cocok.',[
        'Produk A(m×n)B(n×p) terdefinisi dan berukuran m×p. Aturan ini mengikuti aliran input-output transformasi.',
        'Setiap entri hasil merupakan dot product satu baris A dengan satu kolom B.'
      ],['(m\\times n)(n\\times p)\\to(m\\times p)','(AB)_{ij}=\\sum_k A_{ik}B_{kj}'],{title:'Cek sebelum hitung',prompt:'(4×2)(2×5).',steps:['Dua ukuran dalam sama-sama 2.','Hasil berukuran 4×5.']},'AB terdefinisi tidak berarti BA juga terdefinisi.'),
      section('empat-pandangan','Baris, kolom, dan Ax','Satu operasi memiliki beberapa cerita yang saling melengkapi.',[
        'Pandangan baris membaca tiap output sebagai dot product baris A dengan x. Pandangan kolom membaca Ax sebagai kombinasi linear kolom A.',
        'Persamaan Ax=b konsisten tepat ketika b berada pada column space A.'
      ],['Ax=x_1a_1+\\cdots+x_na_n'],{title:'Pandangan kolom',prompt:'Kolom A adalah a₁,a₂ dan x=(2,−1).',steps:['Kalikan kolom pertama dengan 2.','Kurangi kolom kedua: Ax=2a₁−a₂.']},'Jangan memakai baris hasil RREF sebagai basis column space matriks asli.'),
      section('mesin','Transformasi linear','Kolom matriks adalah bayangan vektor basis.',[
        'Skala, rotasi, refleksi, shear, dan proyeksi semuanya dapat ditulis sebagai matriks.',
        'Linearitas berarti T(u+v)=T(u)+T(v) dan T(cu)=cT(u). Karena itu T(0)=0.'
      ],['A e_1=a_1,\\quad A e_2=a_2'],{title:'Baca kolom',prompt:'A=[[1,2],[0,3]].',steps:['Ae₁=(1,0).','Ae₂=(2,3).']},'Translasi bukan transformasi linear murni karena memindahkan titik nol.'),
      section('komposisi','Komposisi dan urutan','Matriks paling kanan bekerja lebih dahulu.',[
        'Pada (AB)x, vektor x diproses oleh B, lalu hasilnya diproses A.',
        'Urutan penting karena perkalian matriks umumnya tidak komutatif.'
      ],['(AB)x=A(Bx)', '(AB)^T=B^TA^T'],{title:'Dua mesin',prompt:'B adalah rotasi dan A adalah shear.',steps:['Terapkan rotasi B pada x.','Terapkan shear A pada hasil Bx.']},'Jangan membaca komposisi dari kiri ke kanan.')
    ]
  },
  {
    id:'determinan',order:4,title:'Determinan & Invers',shortTitle:'Determinan',icon:'◇',color:'#e67e22',sourceSlides:'Slide 34–45 dan checkpoint 4',
    description:'Hubungkan perubahan luas, singularitas, operasi baris, dan proses membalik transformasi.',
    objectives:['Menghitung dan menafsirkan determinan','Mendeteksi matriks singular','Mencari invers dengan Gauss–Jordan'],
    demo:{kind:'determinan',title:'Luas, orientasi, dan determinan',instruction:'Ubah matriks. Besar determinan mengatur luas; tandanya menunjukkan orientasi.'},
    sections:[
      section('makna','Faktor perubahan luas','Determinan mengukur skala ruang berarah.',[
        'Nilai mutlak determinan adalah faktor perubahan luas di R² atau volume di R³. Tanda negatif berarti orientasi terbalik.',
        'Determinan nol berarti ruang mengempis ke dimensi lebih rendah sehingga informasi hilang.'
      ],['\\operatorname{luas}(T(S))=|\\det T|\\operatorname{luas}(S)'],{title:'Peta berubah',prompt:'Luas awal 8 dan det(T)=−3.',steps:['Gunakan |−3|=3.','Luas baru 24; orientasi terbalik.']},'Luas tidak mungkin negatif; gunakan nilai mutlak determinan.'),
      section('hitung','Menghitung determinan','Struktur sering memberi jalan pintas.',[
        'Untuk 2×2 gunakan ad−bc. Untuk matriks segitiga, kalikan entri diagonal.',
        'Pertukaran baris membalik tanda, penskalaan baris mengalikan determinan, dan penambahan kelipatan baris lain tidak mengubahnya.'
      ],['\\det\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}=ad-bc','\\det(AB)=\\det(A)\\det(B)'],{title:'Matriks segitiga',prompt:'Diagonalnya 2,3,5.',steps:['Entri di luar diagonal tidak diperlukan.','Determinan=2·3·5=30.']},'Saat memakai OBE, catat pengaruh setiap operasi terhadap determinan.'),
      section('invers','Invers sebagai undo','Invers membatalkan transformasi.',[
        'A⁻¹ ada tepat ketika A persegi dan det(A)≠0. Saat ada, A⁻¹A=AA⁻¹=I.',
        'Gauss–Jordan mencari invers dengan mereduksi [A|I] menjadi [I|A⁻¹].'
      ],['A^{-1}=\\frac1{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}'],{title:'Selesaikan sistem',prompt:'Ax=b dan A invertibel.',steps:['Kalikan kedua sisi dengan A⁻¹.','x=A⁻¹b; cek kembali Ax=b.']},'Jangan membagi matriks secara informal; gunakan invers hanya jika terbukti ada.'),
      section('ekuivalensi','Peta invertibilitas','Banyak tanda menunjuk fakta yang sama.',[
        'Untuk matriks persegi, invers ada, determinan nonnol, rank penuh, nullspace hanya nol, dan setiap Ax=b punya solusi unik adalah pernyataan setara.',
        'Hubungan ini memungkinkan kita memilih tes tercepat sesuai data soal.'
      ],['A^{-1}\\text{ ada}\\Longleftrightarrow\\det A\\ne0\\Longleftrightarrow\\operatorname{rank}(A)=n'],{title:'Pilih tes',prompt:'Dua kolom A sama.',steps:['Kolom dependen sehingga rank tidak penuh.','A singular dan det(A)=0.']},'Kesetaraan lengkap ini berlaku untuk matriks persegi.')
    ]
  },
  {
    id:'sistem',order:5,title:'Sistem Linear & Subspace',shortTitle:'Sistem linear',icon:'≋',color:'#138a72',sourceSlides:'Slide 46–59 dan checkpoint 5–6',
    description:'Gunakan eliminasi untuk membaca solusi, pivot, rank, nullspace, span, dan basis.',
    objectives:['Melakukan OBE dan membaca RREF','Mengklasifikasikan banyak solusi','Menentukan rank, nullity, span, dan basis'],
    demo:{kind:'sistem',title:'Stepper operasi baris',instruction:'Pilih kelipatan baris pertama yang dikurangi dari baris kedua dan amati sistem ekuivalennya.'},
    sections:[
      section('obe','Augmented matrix dan OBE','Eliminasi menyederhanakan tanpa mengubah himpunan solusi.',[
        'Tiga OBE sah: menukar baris, mengalikan baris dengan skalar nonnol, dan menambahkan kelipatan baris lain.',
        'REF memudahkan substitusi balik; RREF membuat pivot menjadi 1 dan satu-satunya entri nonnol di kolomnya.'
      ],['[A\\mid b]\\xrightarrow{\\text{OBE}}[R\\mid c]'],{title:'Hilangkan x',prompt:'R₂←R₂−2R₁.',steps:['Kalikan seluruh R₁, termasuk ruas kanan.','Kurangkan dari setiap entri R₂.']},'Operasi baris harus diterapkan ke seluruh baris augmented matrix.'),
      section('solusi','Tiga kemungkinan solusi','Pivot dan kontradiksi menceritakan geometri solusi.',[
        'Pivot di setiap variabel tanpa kontradiksi memberi solusi unik. Variabel bebas memberi tak hingga solusi. Baris [0 … 0 | c] dengan c≠0 memberi tidak ada solusi.',
        'Solusi parametrik menuliskan satu titik khusus ditambah kombinasi arah nullspace.'
      ],['x=x_p+t_1v_1+\\cdots+t_kv_k'],{title:'Baca RREF',prompt:'Tiga variabel dan dua pivot.',steps:['Ada satu variabel bebas.','Jika konsisten, solusi membentuk garis parametrik.']},'Jangan menyimpulkan “tak hingga” hanya dari baris nol; periksa kontradiksi.'),
      section('rank-null','Rank dan nullspace','Rank menghitung arah output; nullity menghitung arah input yang hilang.',[
        'Rank adalah jumlah pivot. Nullspace berisi semua x yang dipetakan ke nol.',
        'Teorema rank–nullity membagi jumlah kolom menjadi dimensi yang terlihat dan yang hilang.'
      ],['\\operatorname{rank}(A)+\\dim\\operatorname{Null}(A)=n'],{title:'Encoder',prompt:'A:R⁷→R⁴ memiliki rank 3.',steps:['Jumlah kolom/input=7.','Nullity=7−3=4.']},'Rank dibatasi minimum dari jumlah baris dan kolom.'),
      section('basis','Span, basis, dan subspace','Basis adalah daftar arah yang cukup tanpa redundansi.',[
        'Basis harus independen dan merentang subspace. Banyak vektor dalam setiap basis subspace sama dan disebut dimensinya.',
        'Basis column space diambil dari kolom pivot matriks asli; basis nullspace berasal dari solusi Ax=0.'
      ],['\\operatorname{Col}(A)=\\operatorname{span}\\{\\text{kolom pivot asli}\\}'],{title:'Basis R²',prompt:'Pilih dua vektor tidak sejajar.',steps:['Cek satu bukan kelipatan yang lain.','Dua arah independen di R² otomatis merentang R².']},'Kolom pivot RREF menunjukkan indeks, tetapi basis Col(A) diambil dari A asli.')
    ]
  },
  {
    id:'proyeksi',order:6,title:'Ortogonalitas & Proyeksi',shortTitle:'Proyeksi',icon:'⊥',color:'#102a43',sourceSlides:'Slide 60–64 dan checkpoint 7',
    description:'Pisahkan sinyal menjadi komponen yang dikenali dan residual yang ortogonal.',
    objectives:['Mengenali matriks ortogonal','Menghitung proyeksi satu arah','Memverifikasi residual dan idempotensi'],
    demo:{kind:'proyeksi',title:'Proyeksi dan residual',instruction:'Gerakkan vektor b. Komponen biru mengikuti arah acuan; residual selalu tegak lurus.'},
    sections:[
      section('ortogonal','Ortogonalitas','Arah ortogonal tidak saling mencampur.',[
        'Dua vektor ortogonal jika dot product nol. Basis ortonormal terdiri atas vektor satuan yang saling ortogonal.',
        'Matriks Q ortogonal memiliki kolom ortonormal dan memenuhi QᵀQ=I; panjang serta sudut dipertahankan.'
      ],['Q^TQ=I,\\quad Q^{-1}=Q^T,\\quad \\|Qx\\|=\\|x\\|'],{title:'Rotasi menjaga panjang',prompt:'‖x‖=7 dan Q ortogonal.',steps:['Gunakan QᵀQ=I.','‖Qx‖²=xᵀQᵀQx=xᵀx=49.']},'Kolom saling tegak lurus saja belum cukup; masing-masing juga harus bernorm satu.'),
      section('satu-arah','Proyeksi ke satu arah','Proyeksi adalah bayangan terdekat pada sebuah garis.',[
        'Koefisien c dipilih agar residual b−ca ortogonal terhadap a.',
        'Matriks proyeksi P simetris dan idempoten: P²=P.'
      ],['c=\\frac{a^Tb}{a^Ta},\\quad \\operatorname{proj}_a(b)=ca','P=\\frac{aa^T}{a^Ta}'],{title:'Sinyal dikenali',prompt:'a=(1,2), b=(3,4).',steps:['aᵀb=11 dan aᵀa=5.','c=11/5 dan residual ortogonal a.']},'Jangan lupa membagi dengan aᵀa kecuali a sudah vektor satuan.'),
      section('column-space','Proyeksi ke column space','Least squares menangani sistem yang tidak konsisten.',[
        'Jika b tidak berada di Col(A), cari Ax yang paling dekat dengan b. Residual harus ortogonal terhadap semua kolom A.',
        'Normal equation mengubah syarat ortogonalitas menjadi sistem yang dapat diselesaikan.'
      ],['A^T(b-A\\hat x)=0','A^TA\\hat x=A^Tb'],{title:'Makna geometris',prompt:'b tidak berada di bidang Col(A).',steps:['Jatuhkan b tegak lurus ke bidang.','Titik kaki adalah A x-hat; sisa adalah residual.']},'AᵀA bisa singular jika kolom A dependen; jangan otomatis mengasumsikan invers ada.')
    ]
  },
  {
    id:'eigen',order:7,title:'Eigen & PCA',shortTitle:'Eigen dan PCA',icon:'λ',color:'#7656c9',sourceSlides:'Slide 65–70 dan checkpoint 8–9',
    description:'Temukan arah yang tidak berbelok dan gunakan arah variasi terbesar untuk merangkum data.',
    objectives:['Menentukan eigenvalue dan eigenvector','Memakai trace–determinan untuk 2×2','Menafsirkan PCA sebagai proyeksi'],
    demo:{kind:'eigen',title:'Pencari arah eigen',instruction:'Putar arah vektor. Saat Av sejajar v, indikator eigen menyala.'},
    sections:[
      section('eigenvector','Arah yang tidak berbelok','Eigenvector hanya berubah skala saat ditransformasi.',[
        'Vektor nonnol v adalah eigenvector jika Av=λv. Nilai λ mengukur faktor skala; tanda negatif juga membalik arah.',
        'Semua kelipatan nonnol dari eigenvector mewakili arah eigen yang sama.'
      ],['Av=\\lambda v,\\quad v\\ne0'],{title:'Cek kandidat',prompt:'Hitung Av lalu bandingkan dengan v.',steps:['Jika setiap komponen memiliki faktor yang sama, v adalah eigenvector.','Faktor bersama itu adalah λ.']},'Vektor nol tidak pernah disebut eigenvector.'),
      section('mencari','Mencari eigenpair','Eigenvalue membuat A−λI kehilangan invers.',[
        'Cari akar polinom karakteristik det(A−λI)=0. Untuk setiap akar, selesaikan nullspace (A−λI)v=0.',
        'Untuk 2×2, jumlah eigenvalue adalah trace dan hasil kalinya determinan.'
      ],['\\det(A-\\lambda I)=0','\\lambda_1+\\lambda_2=\\operatorname{tr}(A),\\quad\\lambda_1\\lambda_2=\\det(A)'],{title:'Matriks simetris',prompt:'A=[[2,1],[1,2]].',steps:['Polinom=(λ−3)(λ−1).','Arah eigen: (1,1) untuk 3 dan (1,−1) untuk 1.']},'Setelah menemukan v, selalu verifikasi pada A asli, bukan hanya persamaan tereduksi.'),
      section('pca','PCA dasar','PCA memilih koordinat yang mengikuti variasi data.',[
        'Setelah data dipusatkan, matriks kovarians merangkum penyebaran. Eigenvector dengan eigenvalue terbesar menjadi principal component pertama.',
        'Proyeksi ke PC₁ mereduksi dimensi sambil mempertahankan variasi sebanyak mungkin.'
      ],['C=\\frac1nX^TX','PC_1=\\text{eigenvector milik }\\lambda_{\\max}'],{title:'Kovarians diagonal',prompt:'C=diag(4,1).',steps:['Variansi pada sumbu-x adalah 4, lebih besar dari 1.','PC₁=(1,0).']},'PCA sensitif pada skala fitur; standardisasi mungkin diperlukan sebelum membandingkan fitur berbeda satuan.')
    ]
  },
  {
    id:'pengayaan',order:8,title:'Strategi & Pengayaan',shortTitle:'Pengayaan',icon:'★',color:'#c23b3b',sourceSlides:'Slide 71–72 dan lampiran',
    description:'Satukan strategi verifikasi OSN dengan diagonalisasi, pangkat matriks, dan pola periodik.',
    objectives:['Memilih shortcut berdasarkan struktur','Mendiagonalisasi matriks sederhana','Menghitung pangkat tanpa perkalian berulang'],
    demo:{kind:'pengayaan',title:'Pola pangkat matriks',instruction:'Ubah pangkat n dan amati pola periodik rotasi serta pertumbuhan arah dominan.'},
    sections:[
      section('strategi','Strategi soal OSN','Struktur lebih berharga daripada hitungan panjang.',[
        'Mulai dari ukuran, cari matriks segitiga atau simetri, dan tentukan apakah soal meminta hitungan atau interpretasi.',
        'Verifikasi sesuai objek: cek dimensi, substitusi Ax=b, AA⁻¹=I, residual ortogonal, atau Av=λv.'
      ],['\\text{struktur}\\to\\text{shortcut}\\to\\text{hitung}\\to\\text{verifikasi}'],{title:'Urutan kerja',prompt:'Diberikan pangkat matriks sangat besar.',steps:['Cari diagonal, eigen, atau periode sebelum mengalikan.','Gunakan modulo untuk rotasi periodik.']},'Jangan memulai aritmetika panjang sebelum membaca pola.'),
      section('diagonal','Diagonalisasi','Koordinat eigen menyederhanakan transformasi.',[
        'Jika A memiliki cukup eigenvector independen, susun P dari eigenvector dan D dari eigenvalue sehingga A=PDP⁻¹.',
        'Pangkat menjadi mudah karena D diagonal.'
      ],['A=PDP^{-1}','A^n=PD^nP^{-1}'],{title:'Pangkat cepat',prompt:'D=diag(3,1).',steps:['Dⁿ=diag(3ⁿ,1).','Kembalikan koordinat dengan P dan P⁻¹.']},'Tidak semua matriks dapat didiagonalisasi; perlu basis eigenvector.'),
      section('periodik','Rotasi periodik','Sudut membuat pangkat mudah dibaca.',[
        'Komposisi rotasi menjumlahkan sudut. Rotasi 90° berperiode 4 dan rotasi 45° berperiode 8.',
        'Eksponen besar cukup direduksi modulo periode.'
      ],['R(\\alpha)R(\\beta)=R(\\alpha+\\beta)','R(90^\\circ)^n=R(90n^\\circ)'],{title:'Tahun besar',prompt:'Cari R(90°)^2026.',steps:['2026 mod 4 = 2.','Hasil R(180°)=−I.']},'Pastikan satuan sudut konsisten dan urutan transformasi sesuai.'),
      section('ringkasan','Peta konsep akhir','Semua jalan kembali ke Ax=b.',[
        'Kolom menjelaskan span dan image; baris menjelaskan kendala; transformasi menjelaskan gerak; nullspace menjelaskan informasi yang hilang.',
        'Determinan, rank, invers, dan solusi unik adalah wajah berbeda dari struktur yang sama pada matriks persegi.'
      ],['Ax=b,\\quad b\\in\\operatorname{Col}(A)'],{title:'Checklist akhir',prompt:'Sebelum mengunci jawaban.',steps:['Cek ukuran dan asumsi.','Substitusi atau gunakan identitas definisi.','Tafsirkan hasil dalam konteks soal.']},'Jawaban numerik tanpa interpretasi sering belum menuntaskan soal cerita.')
    ]
  }
]

export const moduleById = (id: string) => modules.find(module => module.id === id)
export const allTopicIds = modules.map(module => module.id) as TopicId[]
