import image1 from '../assets/image-14.jpeg'
import image2 from '../assets/image-13.jpeg'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SectionArticle2 = () => {

        useGSAP(() => {
            const targets = gsap.utils.toArray([".article-text2", ".article-img2"]);
            targets.forEach((target) => {
                gsap.from(target,
                    {
                        y: 50,
                        opacity: 0,
                        duration: 1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: target,
                            start: "top 85%",
                            toggleActions: "restart none none reverse"
                        }
                    }
                );
            });
    }, []);

  return (
    <section className='relative overflow-hidden'>
        <div className='flex flex-col gap-5 max-w-[1300px] mx-auto py-10 items-center px-3'>
            <h1 className='article-text2 text-justify font-semibold text-lg md:text-xl lg:text-2xl'>Di Bawah Kendali Algoritma: Kerja Ojol di Tengah Ledakan Ekonomi Digital</h1>
            <p className='article-text2 mb-3 italic text-sm md:text-md lg:text-lg lg:mb-10'>Aureen Trevisia</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>JAKARTA - Pertumbuhan ekonomi digital dalam satu dekade terakhir telah mengubah lanskap kerja di Indonesia secara drastis. Platform berbasis aplikasi hadir sebagai solusi mobilitas, membuka pasar baru, sekaligus menciptakan jenis pekerjaan yang sebelumnya tidak pernah dibayangkan. Salah satu yang paling menonjol adalah ojek online. Dari kota besar hingga daerah pinggiran, pengemudi ojek online menjadi wajah paling nyata dari transformasi digital.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Kementerian Perhubungan (Kemenhub) mencatat jumlah mitra pengemudi transportasi daring di Indonesia kini mencapai lebih dari tujuh juta orang. Angka tersebut sering diposisikan sebagai bukti keberhasilan ekonomi digital dalam menyerap tenaga kerja. Namun, di balik statistik yang tampak impresif itu, tersimpan realitas kerja yang jauh lebih kompleks bahkan rapuh.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Di sebuah pangkalan ojek dekat Summarecon Mall Serpong, Gading Serpong, Andri (30) memarkirkan motornya sambil berteduh dari terik matahari. Dalam waktu istirahatnya, Andri duduk sambil menaruh segelas kopi di sisi kanannya. Sejak 2015, ia menggantungkan hidupnya pada aplikasi ojek online. Dulu, menurut Andri, bekerja sebagai ojol terasa menjanjikan. Bonus mudah diraih, order terus berdatangan, dan pendapatan relatif stabil. Kini, situasinya jauh berbeda.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>“Sistemnya acak. Kita cuma nerima dan jalanin,” ujar Andri. Ia mengaku tak lagi bisa memilih order atau membaca pola kerja seperti sebelumnya. Semua keputusan mulai dari siapa dapat order, kapan insentif muncul, hingga kapan akun dianggap bermasalah, sepenuhnya berada di tangan aplikasi. Pengemudi, seperti Andri, hanya bisa mengikuti tanpa benar-benar memahami mekanisme di baliknya.</p>
            <img src={image1} alt="" className='article-img2 w-[1000px] my-4 md:my-6 lg:my-15'/>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Survei Badan Penelitian dan Pengembangan Kementerian Perhubungan pada 2022 terhadap 2.016 pengemudi ojek online di wilayah Jabodetabek menunjukkan 54 persen pengemudi menjadikan ojol sebagai pekerjaan utama. Ironisnya, lebih dari separuh responden hanya memperoleh pendapatan harian sekitar Rp50 ribu hingga Rp100 ribu.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Jumlah tersebut hampir setara dengan biaya operasional harian yang harus mereka keluarkan, mulai dari bahan bakar, makan, pulsa internet, hingga perawatan kendaraan. Dalam kondisi seperti ini, keuntungan bersih yang diterima pengemudi nyaris tak menyisakan ruang aman secara ekonomi.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Kerja sebagai pengemudi ojol hari ini bukan lagi sekadar mengantar penumpang atau pesanan makanan. Mereka bekerja di bawah kendali algoritma. Sebuah sistem digital yang mengatur ritme kerja, menentukan pendapatan, sekaligus memberi sanksi. Banyak pengemudi menyebut kondisi ini sebagai “mengejar algoritma” untuk bekerja lebih lama dan menerima lebih banyak order. Dengan harapan sistem berpihak kepada mereka.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Tekanan ekonomi semakin berat karena status pengemudi tetap didefinisikan sebagai mitra, bukan pekerja. Status ini membuat perusahaan platform tidak memiliki kewajiban penuh untuk memberikan jaminan sosial. Risiko kecelakaan, sakit, hingga biaya perawatan kendaraan sebagian besar ditanggung sendiri oleh pengemudi. Padahal, intensitas kerja tinggi dan jam kerja panjang menjadi konsekuensi tak tertulis dari sistem berbasis target.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Sigit Setiawan (55), Peneliti Ahli Muda pada Kelompok Riset Manajemen Organisasi, industri dan Sumber Daya Manusia (SDM) di Pusat Riset Ekonomi Pusat Riset Ekonomi Industri, Jasa, dan Perdagangan, Organisasi Riset Tata Kelola Pemerintahan, Ekonomi dan Kesejahteraan Masyarakat, Badan Riset dan Inovasi Nasional.  menilai kondisi ini berpotensi menjerumuskan pengemudi dalam apa yang ia sebut sebagai economy trap. “Pendapatan driver sangat bergantung pada algoritma yang tidak diregulasi,” kata Sigit saat diwawancarai pada Selasa (16/12/2025).</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Melalui layar Zoom, Sigit mengemukakan berbagai pendapat dari sudut pandangnya. Menurutnya, pada fase awal perkembangan ojek online, pengemudi memang diuntungkan. Pasar baru terbuka, permintaan tinggi, dan pendapatan bisa mencapai jutaan rupiah per bulan. Namun, seiring waktu, strategi bisnis platform berubah. Subsidi dan promosi besar-besaran yang dulu menjadi andalan mulai dikurangi.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>“Istilahnya dulu membakar uang. Sekarang perusahaan berusaha mengembalikan uang yang dibakar,” ujar Sigit. Ketika fokus bergeser pada efisiensi dan profitabilitas, tekanan itu dialihkan ke sistem kerja termasuk skema pembagian hasil dan algoritma distribusi order.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Masalahnya kini terletak pada algoritma yang bekerja sebagai black box. Artinya algoritma mengatur segalanya, tetapi tidak transparan. Bahkan, menurut Sigit, perusahaan sendiri sering berlindung di balik algoritma. “Perusahaan bisa bilang, ini bukan keputusan kami, ini keputusan sistem,” ujarnya. Dalam situasi seperti ini, pengemudi kehilangan ruang tawar yang terjamin.</p>
            
            <img src={image2} alt="" className='article-img2 w-[1000px] my-4 md:my-6 lg:my-15'/>
            
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Sigit menggambarkan persoalan ini dengan penggunaan kecerdasan buatan di sektor lain, seperti rumah sakit. Jika algoritma hanya diarahkan untuk memaksimalkan keuntungan, maka ia bisa menghasilkan keputusan yang merugikan manusia. “Masalahnya bukan hanya pada penerapan dan penggunaan, tetapi pada etika dan pengaturan algoritma itu sendiri,” kata Sigit.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Di Indonesia, regulasi masih berfokus pada aspek luar dari sistem digital. Pemerintah telah mengatur tarif transportasi online melalui Keputusan Menteri Perhubungan Nomor KP 667 Tahun 2022, termasuk pembatasan potongan aplikator maksimal 20 persen. Namun, aturan tersebut belum menyentuh bagaimana algoritma bekerja, belajar, dan mengambil keputusan yang berdampak langsung pada pendapatan pengemudi.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Hingga pada akhirnya, relasi kuasa antara perusahaan dan pengemudi menjadi tumpang tindih. Jika potongan dinilai terlalu besar, pengemudi masih bisa melakukan protes terbuka atau aksi demonstrasi. Namun, ketika pendapatan menurun akibat penilaian sistem, tidak ada pihak yang bisa dimintai pertanggungjawaban secara jelas. Algoritma menjadi penentu sekaligus tameng.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Ketimpangan inilah yang mendorong gelombang aksi protes pengemudi di berbagai daerah sepanjang 2025. Mereka menuntut pembagian hasil yang lebih adil, transparansi sistem, serta perlindungan kerja yang lebih layak. Di jalan-jalan ibu kota hingga kota-kota besar lainnya, suara pengemudi menggema sebagai pengingat bahwa di balik kemudahan layanan digital, ada kerja manusia yang rentan.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Bagi Andri, si pengemudi ojek online, tuntutan itu sesederhana kejelasan. Ia ingin tahu bagaimana sistem menilai kinerjanya, mengapa order bisa tiba-tiba sepi, dan bagaimana pendapatan sebenarnya dihitung. “Kalau kita tahu aturannya, setidaknya kita bisa nyesuain,” tambahnya. </p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Ledakan ekonomi digital sering dipahami sebagai kisah sukses inovasi dan efisiensi. Namun, pengalaman pengemudi ojek online menunjukkan bahwa kemajuan teknologi juga membawa konsekuensi sosial yang tidak kecil. Ketika algoritma menjadi pusat pengambilan keputusan, manusia berisiko terpinggirkan dalam sistem yang seharusnya melayani mereka.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Tanpa regulasi yang menyentuh teknologi yakni algoritma dan etika di dalamnya, ekonomi digital berpotensi memperlebar ketimpangan. Pengemudi akan terus bekerja dalam ketidakpastian, menggantungkan hidup pada sistem yang tak bisa mereka lihat maupun pahami.</p>
            <p className='article-text2 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Teknologi, pada akhirnya, bukan hanya soal aplikasi yang canggih atau valuasi perusahaan yang tinggi. Ia juga soal bagaimana manusia diperlakukan di dalamnya. Selama algoritma memegang kendali tanpa pengawasan, pertanyaan tentang keadilan kerja di era digital akan terus menggantung bersama para pengemudi yang setiap hari menyusuri jalanan kota, mengejar order demi bertahan hidup.</p>       
        </div>
    </section>
  )
}

export default SectionArticle2