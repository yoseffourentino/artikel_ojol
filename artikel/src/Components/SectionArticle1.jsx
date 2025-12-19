import image1 from '../assets/image-1.png'
import image2 from '../assets/image-2.png'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SectionArticle1 = () => {

    useGSAP(() => {
            const targets = gsap.utils.toArray([".article-text", ".article-img"]);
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
            <h1 className='text-justify text-lg font-semibold md:text-xl lg:text-2xl
            '>Apa Kata Data? Sejauh Mana Ekonomi Digital Benar-Benar Menyejahterakan Pengemudi Ojol?</h1>
            <p className='mb-3 italic text-sm md:text-md lg:text-lg lg:mb-10'>Mianda Florentina</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>JAKARTA, — Pagi masih gelap ketika Andri menyalakan motornya di sekitar Stasiun Tangerang. Gerimis turun tipis, jaket hijau yang ia kenakan sudah mulai lembap.</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Di layar ponselnya, aplikasi ojek online belum juga berbunyi. Padahal hari baru saja dimulai. “Kalau sekarang, bukan soal rajin atau enggak,” katanya pelan. “Kadang sudah muter berjam-jam, order tetap sepi.”</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Bagi jutaan pengemudi ojek online (ojol) di Indonesia, pemandangan seperti ini bukan hal asing. Mereka adalah wajah paling terlihat dari ekonomi digital yang hadir di jalanan, di gang sempit, di depan rumah kita. Namun di balik kemudahan satu sentuhan layar, tersimpan pertanyaan besar.</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Apakah ekonomi digital benar-benar membawa kesejahteraan bagi mereka yang menggerakkannya?</p>
            
            <img src={image1} alt="" className='article-img w-[1000px] my-4 md:my-6 lg:my-15'/>
            
            <h1 className='article-text text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Ledakan Ekonomi Digital dan Janji Kesejahteraan</h1>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Sejak kemunculannya, platform ojek online kerap dipuji sebagai solusi pengangguran dan simbol inklusi ekonomi. Fleksibilitas waktu dan janji penghasilan jutaan rupiah per bulan menjadi daya tarik utama. Tak heran, jumlah pengemudi melonjak drastis.</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Data menunjukkan, pada 2020 jumlah driver ojol diperkirakan mencapai lebih dari 4 juta orang. Angka ini terus bertambah. Kementerian Perhubungan bahkan mencatat jumlah mitra pengemudi ojek online telah menembus lebih dari 7 juta orang. Pertumbuhan ini sejalan dengan masifnya adopsi layanan digital di kota-kota besar.</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Namun, di balik grafik yang terus menanjak, realitas di lapangan tak selalu seindah narasi perusahaan. Survei Balitbang Kementerian Perhubungan terhadap 2.016 pengemudi ojol di Jabodetabek pada 2022 menunjukkan fakta yang lebih getir. Pendapatan harian mayoritas pengemudi berada di kisaran Rp50 ribu sampai Rp100 ribu, angka yang nyaris setara dengan biaya operasional harian mereka.</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Artinya, setelah bensin, servis motor, dan kebutuhan kerja lain dipotong, sisa pendapatan yang benar-benar bisa dibawa pulang menjadi sangat tipis.</p>
            <h1 className='article-text text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Kisah di Balik Helm dan Jaket</h1>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Andri, yang telah menjadi driver sejak 2015, merasakan perubahan itu secara langsung. Di awal kemunculan aplikasi, sistem masih menggunakan mekanisme “bidding”. Kini, order masuk secara acak melalui algoritma. “Sekarang kita enggak bisa milih. Datangnya random,” ujarnya.</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Pendapatan pun tak lagi pasti. Dalam sehari, ia bisa memperoleh Rp200 ribu hingga Rp300 ribu bersih jika ramai. Namun angka itu bukan jaminan. “Kadang ya cuma cukup buat nutup bensin dan makan,” katanya.</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Yang membuat posisi pengemudi semakin rapuh adalah status mereka sebagai “mitra”. Secara formal, mereka bukan pekerja tetap. Konsekuensinya, tak ada jaminan upah minimum, jaminan sosial wajib, atau perlindungan kerja layaknya buruh formal. Risiko kecelakaan, kesehatan, hingga keamanan malam hari sepenuhnya ditanggung sendiri.</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>“Kalau ada komplain dari customer, bisa langsung kena suspend,” ujar Andri. Batas pelanggaran sering kali tidak jelas. Salah kirim makanan atau keterlambatan kecil bisa berujung sanksi sistem. Dalam posisi ini, algoritma menjadi hakim yang tak terlihat dan tak bisa diajak berdialog.</p>
            <h1 className='article-text text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Narasi Media vs Realitas Jalanan</h1>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Di ruang publik, narasi kesejahteraan pengemudi masih kerap diulang. Klaim penghasilan tinggi dan bonus insentif menjadi materi promosi yang familiar. Namun, liputan lapangan menunjukkan jarak antara klaim dan realitas.</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Penyesuaian tarif yang ditetapkan pemerintah, misalnya, tidak selalu berbanding lurus dengan peningkatan pendapatan pengemudi. Setelah tarif baru diberlakukan, justru banyak pengemudi melaporkan penurunan jumlah pesanan. </p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Survei Kemenhub mencatat, sebelum penyesuaian tarif, mayoritas pengemudi menerima 5–10 pesanan per hari. Setelahnya, lebih dari separuh hanya mendapat kurang dari lima pesanan per hari.</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Situasi ini memicu gelombang protes. Sepanjang 2025, ribuan hingga puluhan ribu driver ojol turun ke jalan, menuntut pembagian hasil yang lebih adil, transparansi potongan aplikasi hingga hak tunjangan hari raya. Aksi-aksi ini menjadi sinyal bahwa ada ketegangan serius dalam ekosistem ekonomi digital.</p>
            
            <img src={image2} alt="" className='article-img w-[1000px] my-4 md:my-6 lg:my-15'/>
            
            <h1 className='article-text text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Kerja Fleksibel Tanpa Perlindungan</h1>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Fleksibilitas sering disebut sebagai keunggulan utama kerja ojol. Aplikasi bisa dimatikan kapan saja. Namun, fleksibilitas ini juga menjadi jebakan. Untuk mengejar target pendapatan minimum, banyak pengemudi harus bekerja lebih lama bahkan hingga larut malam.</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Tanpa perlindungan sosial yang memadai, satu kecelakaan kecil bisa berdampak besar. Banyak pengemudi mengandalkan BPJS Kesehatan pribadi, bukan fasilitas dari perusahaan. Dalam praktiknya, status “mitra” membuat tanggung jawab sosial perusahaan menjadi terbatas. </p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Peneliti ekonomi digital dari BRIN, Sigit Setiawan, menilai kondisi ini sebagai bentuk tekanan khas ekonomi platform. Di awal, platform memang membuka pasar baru dan meningkatkan pendapatan. Namun seiring waktu, persentase yang diterima pengemudi justru cenderung menurun, sementara posisi tawar mereka melemah.</p>
            <h1 className='article-text text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Algoritma dan Risiko “Economy Trap”</h1>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Salah satu aspek paling problematis adalah peran algoritma. Pendapatan pengemudi sangat bergantung pada sistem yang tidak transparan. “Algoritma menentukan siapa dapat order, kapan, dan berapa banyak,” jelas Sigit. Ketika pendapatan turun, perusahaan bisa dengan mudah menyebutnya sebagai “masalah sistem”.</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Di sinilah muncul risiko economy trap. Pengemudi terus bekerja mengikuti logika aplikasi mengejar bonus, rating, dan insentif tanpa kepastian jangka panjang. Mereka terjebak dalam kerja intensif dengan margin keuntungan yang semakin tipis. </p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Ironisnya, algoritma belum menjadi objek regulasi yang jelas. Pemerintah menetapkan batas tarif dan potongan maksimal 20 persen melalui Kepmenhub Nomor KP 667 Tahun 2022. Namun, pengawasan terhadap sistem digital yang mengatur distribusi order masih sangat terbatas.</p>
            <h1 className='article-text text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Di Persimpangan Inovasi dan Keadilan</h1>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Ekonomi digital telah mengubah wajah transportasi dan membuka akses kerja bagi jutaan orang. Namun data dan cerita lapangan menunjukkan bahwa pertumbuhan tidak selalu berarti kesejahteraan. Bagi banyak pengemudi ojol, kehidupan kini bergerak di antara angka-angka di layar bukan lagi soal siang atau malam, melainkan soal bertahan.</p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>“Kita harus pintar menyesuaikan,” kata Andri menutup percakapan. Kalimat itu terdengar sederhana, tapi menyimpan beban besar. Di tengah inovasi yang melaju cepat, pertanyaan tentang keadilan, perlindungan, dan masa depan kerja digital masih menggantung. </p>
            <p className='article-text text-justify text-sm self-start md:text-[16px] lg:text-xl'>Ekonomi digital mungkin telah tumbuh pesat. Namun tanpa regulasi yang adaptif dan keberpihakan pada manusia di balik aplikasi, kesejahteraan pengemudi ojol bisa jadi hanya tinggal janji indah di data, rapuh di jalanan.</p>
            
        </div>
    </section>
  )
}

export default SectionArticle1