import image1 from '../assets/image-5.png'
import image2 from '../assets/image-6.png'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SectionArticle3 = () => {
        useGSAP(() => {
            const targets = gsap.utils.toArray([".article-text3", ".article-img3"]);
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
            <h1 className='article-text3 text-justify font-semibold text-lg md:text-xl lg:text-2xl'>Terjepit di Ekonomi Digital, Pengemudi Ojol Hadapi Ketimpangan</h1>
            <p className='article-text3 mb-3 italic text-sm md:text-md lg:text-lg lg:mb-10'>Nata Dhea Tania</p>
            <p className='article-text3 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Tangerang — Pertumbuhan layanan ojek online dalam satu dekade terakhir telah membawa perubahan besar dalam pola mobilitas dan aktivitas ekonomi masyarakat Indonesia. Kehadiran platform transportasi berbasis aplikasi ini tidak hanya mempermudah akses perjalanan dan pengantaran barang, tetapi juga membuka peluang kerja bagi jutaan orang. Namun, di balik kemudahan yang dirasakan konsumen, terdapat realitas lain yang dihadapi para pengemudi ojek online. Pertumbuhan pesat sektor ini ternyata tidak selalu berjalan seiring dengan peningkatan kesejahteraan para drivernya.</p>
            <p className='article-text3 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Seiring berkembangnya industri ojek online, berbagai perubahan kebijakan internal platform mulai dirasakan langsung oleh pengemudi. Skema insentif yang sebelumnya menjadi daya tarik utama perlahan mengalami penyesuaian, bahkan pengurangan. Bonus berbasis jumlah perjalanan, jam kerja tertentu, atau tingkat penerimaan order kini semakin sulit dicapai. Kondisi ini membuat pendapatan pengemudi menjadi tidak menentu, bergantung pada algoritma aplikasi dan dinamika permintaan harian. Banyak pengemudi mengaku harus bekerja lebih lama untuk memperoleh penghasilan yang sama seperti beberapa tahun sebelumnya.</p>
            <p className='article-text3 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Di sisi lain, pemerintah melalui Kementerian Perhubungan telah berupaya mengatur sektor ini dengan menetapkan tarif batas atas dan batas bawah bagi layanan ojek online. Regulasi tersebut dimaksudkan untuk melindungi pengemudi dari praktik tarif yang terlalu rendah sekaligus menjaga keterjangkauan harga bagi konsumen. Namun, implementasi kebijakan di lapangan tidak selalu berjalan mulus. Pengawasan terhadap ekosistem digital yang kompleks dan terus berkembang menjadi tantangan tersendiri, terutama karena model bisnis platform digital berbeda dengan transportasi konvensional.</p>
            <p className='article-text3 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Salah satu persoalan mendasar adalah status pengemudi ojek online sebagai mitra, bukan pekerja tetap. Status kemitraan ini membuat pengemudi tidak memperoleh perlindungan ketenagakerjaan sebagaimana buruh formal, seperti jaminan upah minimum, jam kerja yang jelas, atau perlindungan sosial yang memadai. Dalam relasi kemitraan tersebut, posisi tawar pengemudi relatif lemah ketika berhadapan dengan perusahaan platform yang memiliki kendali penuh atas sistem aplikasi dan kebijakan operasional.</p>
            
            <img src={image1} alt="" className='article-img3 w-[1000px] my-4 md:my-6 lg:my-15'/>
            
            <p className='article-text3 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Berbagai penelitian tentang ekonomi digital menunjukkan bahwa algoritma aplikasi memegang peran krusial dalam menentukan distribusi order, penilaian kinerja, serta intensitas jam kerja pengemudi. Algoritma tersebut bekerja secara otomatis, mengatur siapa yang mendapatkan pesanan, kapan, dan di wilayah mana. Sistem ini mendorong kompetisi antardriver yang semakin ketat, karena setiap pengemudi berupaya menjaga performa aplikasi agar tetap memperoleh order. Namun, pada saat yang sama, mekanisme ini juga berpotensi menekan pendapatan riil pengemudi, terutama ketika jumlah driver melebihi permintaan.</p>
            <p className='article-text3 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Sementara itu, perusahaan platform menikmati keuntungan skala ekonomi dan penguasaan data dalam jumlah besar. Data perjalanan, perilaku konsumen, serta pola permintaan menjadi aset berharga yang memperkuat posisi bisnis mereka. Di sisi lain, pengemudi menanggung berbagai risiko operasional, mulai dari biaya bahan bakar, perawatan kendaraan, hingga risiko keselamatan di jalan. Risiko kesehatan, seperti kelelahan akibat jam kerja panjang dan minimnya perlindungan asuransi, juga menjadi bagian dari keseharian para driver.</p>
            <p className='article-text3 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Ketimpangan relasi ini memperlihatkan bahwa struktur ekonomi digital belum sepenuhnya berpihak pada tenaga kerja di lapangan. Meskipun disebut sebagai mitra, banyak pengemudi merasa tidak memiliki ruang untuk bernegosiasi terkait kebijakan tarif, insentif, maupun sanksi aplikasi. Pemutusan kemitraan sepihak atau penurunan performa akun sering kali terjadi tanpa penjelasan yang transparan, menambah ketidakpastian dalam menjalani profesi ini.</p>
            <p className='article-text3 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Di tingkat lapangan, tekanan tersebut terasa nyata dalam kehidupan sehari-hari para pengemudi ojek online. Untuk memenuhi kebutuhan keluarga, tidak sedikit driver yang bekerja lebih dari sepuluh jam per hari. Jam kerja yang panjang ini sering kali tidak sebanding dengan penghasilan bersih yang diterima setelah dikurangi biaya operasional. Kenaikan harga bahan bakar, suku cadang, dan biaya perawatan kendaraan semakin mempersempit margin pendapatan pengemudi.</p>
            
            <img src={image2} alt="" className='article-img3 w-[1000px] my-4 md:my-6 lg:my-15'/>
            
            <p className='article-text3 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Kondisi tersebut mendorong munculnya berbagai komunitas dan paguyuban driver ojek online di berbagai daerah. Melalui wadah kolektif ini, para pengemudi saling berbagi informasi, dukungan, serta strategi bertahan di tengah tekanan ekonomi. Lebih jauh, komunitas driver juga mulai aktif menyuarakan aspirasi mereka kepada pemerintah dan perusahaan platform. Tuntutan utama yang disuarakan antara lain transparansi algoritma, kepastian tarif yang adil, serta perlindungan sosial yang lebih memadai.</p>
            <p className='article-text3 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Dialog antara pengemudi, pemerintah, dan perusahaan platform menjadi semakin penting di tengah pesatnya pertumbuhan ekonomi digital. Tanpa regulasi yang adaptif dan pengawasan yang efektif, dikhawatirkan kesenjangan antara keuntungan platform dan kesejahteraan pengemudi akan terus melebar. Pemerintah diharapkan tidak hanya berperan sebagai regulator tarif, tetapi juga sebagai penyeimbang relasi kekuasaan dalam ekosistem digital.</p>
            <p className='article-text3 text-justify text-sm self-start md:text-[16px] lg:text-xl'>Ke depan, tantangan terbesar adalah bagaimana memastikan bahwa inovasi teknologi dan pertumbuhan ekonomi digital dapat berjalan beriringan dengan perlindungan terhadap tenaga kerja. Ojek online telah menjadi bagian penting dari kehidupan perkotaan dan sumber penghidupan bagi jutaan orang. Oleh karena itu, keberlanjutan sektor ini sangat bergantung pada terciptanya sistem yang lebih adil, transparan, dan berorientasi pada kesejahteraan bersama. Tanpa perbaikan struktural, kemudahan yang dinikmati masyarakat berisiko dibangun di atas kerentanan para pengemudi yang menjadi tulang punggung layanan tersebut.</p> 
        </div>
    </section>
  )
}

export default SectionArticle3