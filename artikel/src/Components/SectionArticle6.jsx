import image1 from '../assets/image-11.png'
import image2 from '../assets/image-12.png'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SectionArticle6 = () => {
    useGSAP(() => {
            const targets = gsap.utils.toArray([".article-text6", ".article-img6"]);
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
            <h1 className='article-text6 text-justify text-lg font-semibold md:text-xl lg:text-2xl'>Bekerja untuk Aplikasi: Menakar Masa Depan Pengemudi Ojek Online</h1>
            <p className='article-text6 mb-3 italic text-sm md:text-md lg:text-lg lg:mb-10 text-justify'>Carla Kaditha</p>
            <p className='article-text6 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Jakarta — Pekerjaan ojek online menandai babak penting dalam transformasi dunia kerja di era digital. Ia bukan sekadar fenomena transportasi, melainkan laboratorium besar bagi masa depan kerja berbasis aplikasi. Cara kerja ojol sekarang ini bersifat fleksibel, berbasis algoritma, dan minim kepastian yang memberi gambaran awal tentang bagaimana jutaan jenis pekerjaan lain berpotensi berkembang di masa depan. Oleh karena itu, membicarakan masa depan pekerjaan ojol berarti sekaligus membicarakan arah masa depan dunia kerja secara lebih luas.</p>
            <p className='article-text6 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Di masa depan, pekerjaan ojol akan semakin ditentukan oleh teknologi, khususnya algoritma dan kecerdasan buatan. Aplikasi tidak hanya berfungsi sebagai alat penghubung antara pengemudi dan konsumen, tetapi juga sebagai sistem manajemen kerja yang kompleks. Algoritma menentukan siapa mendapat order, kapan insentif diberikan, hingga kapan akun dapat dinonaktifkan. Jika tren ini berlanjut tanpa pengawasan, pengemudi berisiko menghadapi bentuk kerja yang semakin terotomatisasi, di mana ruang negosiasi manusia semakin sempit dan keputusan kerja sepenuhnya ditentukan oleh sistem digital yang tidak transparan.</p>
            <p className='article-text6 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Salah satu tantangan terbesar masa depan pekerjaan ojol adalah persoalan kepastian dan keberlanjutan penghasilan. Saat ini, pendapatan pengemudi sangat fluktuatif dan bergantung pada kebijakan platform yang dapat berubah sewaktu-waktu. Ke depan, kompetisi antar pengemudi berpotensi semakin ketat seiring bertambahnya jumlah mitra dan menurunnya insentif. Tanpa adanya mekanisme perlindungan pendapatan minimum, pekerjaan ojol berisiko menjadi pekerjaan jangka pendek yang hanya mampu menopang kehidupan dalam kondisi tertentu, bukan sebagai sumber penghidupan yang stabil.</p>
            <p className='article-text6 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Masa depan pekerjaan ojol juga dihadapkan pada persoalan status kerja. Jika model kemitraan tetap dipertahankan tanpa pembaruan regulasi, pengemudi akan terus berada di area abu-abu ketenagakerjaan. Mereka bukan pekerja formal, tetapi juga tidak sepenuhnya mandiri sebagai pelaku usaha. Dalam jangka panjang, kondisi ini berpotensi menciptakan kelas pekerja digital baru yang bekerja penuh waktu namun tanpa hak-hak dasar ketenagakerjaan. Masa depan kerja berbasis aplikasi bisa menjadi semakin rentan jika negara tidak hadir untuk mendefinisikan ulang hubungan kerja di era digital.</p>
            
            <img src={image1} alt="" className='article-img6 w-[1000px] my-4 md:my-6 lg:my-15'/>
            
            <p className='article-text6 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Di sisi lain, perkembangan teknologi juga membawa ancaman baru bagi keberlangsungan pekerjaan ojol itu sendiri. Inovasi seperti kendaraan otonom, optimalisasi rute berbasis AI, dan otomatisasi layanan berpotensi mengurangi kebutuhan terhadap pengemudi manusia dalam jangka panjang. Meskipun ancaman ini belum sepenuhnya nyata dalam waktu dekat, arah perkembangan teknologi menunjukkan bahwa pekerjaan ojol tidak dapat diasumsikan sebagai profesi yang aman dalam jangka panjang. Tanpa strategi transisi dan peningkatan keterampilan, pengemudi berisiko terdorong keluar dari ekosistem kerja digital yang terus berevolusi.</p>
            <p className='article-text6 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Namun masa depan pekerjaan ojol tidak harus berujung pada skenario pesimistis. Justru karena ojol berada di garis depan ekonomi digital, sektor ini memiliki peluang besar untuk menjadi contoh bagaimana kerja platform dapat diatur secara lebih adil dan berkelanjutan. Masa depan yang lebih manusiawi dapat diwujudkan melalui regulasi yang adaptif terhadap perubahan teknologi. Negara dapat mengambil peran dengan merancang kerangka hukum baru yang mengakui kekhasan kerja berbasis aplikasi tanpa menghilangkan perlindungan dasar bagi pekerja.</p>
            <p className='article-text6 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Transparansi algoritma menjadi kunci penting dalam membentuk masa depan pekerjaan ojol. Di masa depan, pengemudi seharusnya tidak hanya menjadi pengguna aplikasi, tetapi juga subjek yang memahami cara sistem bekerja. Keterbukaan mengenai mekanisme pembagian order, penilaian kinerja, dan sanksi akun dapat menciptakan hubungan kerja yang lebih adil. Tanpa transparansi, algoritma akan terus menjadi “kotak hitam” yang memusatkan kekuasaan pada perusahaan platform dan melemahkan posisi tawar pengemudi.</p>
            <p className='article-text6 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Selain itu, masa depan pekerjaan ojol sangat bergantung pada keberadaan jaminan sosial yang relevan dengan karakter kerja digital. Model perlindungan sosial konvensional yang berbasis hubungan kerja formal perlu diperluas agar mencakup pekerja platform. Skema jaminan kecelakaan kerja, kesehatan, dan hari tua dapat dirancang secara fleksibel, misalnya melalui kontribusi bersama antara pengemudi, perusahaan platform, dan negara. Dengan perlindungan ini, pekerjaan ojol dapat menjadi pilihan kerja yang lebih aman dan berkelanjutan, bukan sekadar solusi sementara.</p>

            <img src={image2} alt="" className='article-img5 w-[1000px] my-4 md:my-6 lg:my-15'/>
            
            <p className='article-text6 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Perusahaan platform juga akan memainkan peran menentukan dalam membentuk masa depan pekerjaan ojol. Ke depan, tuntutan terhadap tanggung jawab sosial perusahaan digital diperkirakan akan semakin kuat. Publik tidak lagi hanya menilai platform dari kualitas layanan dan harga, tetapi juga dari cara mereka memperlakukan pengemudi. Jika perusahaan terus mengandalkan fleksibilitas sebagai alasan untuk menghindari tanggung jawab, konflik dengan pekerja berpotensi semakin sering terjadi dan mengancam stabilitas ekosistem bisnis itu sendiri.</p>
            <p className='article-text6 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Masa depan pekerjaan ojol juga akan dipengaruhi oleh kemampuan pengemudi untuk membangun solidaritas dan representasi kolektif. Di tengah sistem kerja yang individual dan berbasis aplikasi, pengemudi sering terfragmentasi dan sulit menyuarakan kepentingan bersama. Namun ke depan, penguatan organisasi atau asosiasi pengemudi dapat menjadi faktor penting dalam memperjuangkan regulasi yang lebih adil. Representasi kolektif dapat membantu menyeimbangkan relasi kuasa antara pengemudi dan perusahaan platform dalam ekonomi digital.</p>
            <p className='article-text6 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Pada akhirnya, pekerjaan ojek online adalah cermin awal dari masa depan kerja berbasis aplikasi. Pilihan kebijakan hari ini akan menentukan apakah pekerjaan ojol berkembang menjadi model kerja digital yang bermartabat atau justru menjadi simbol eksploitasi baru di era teknologi. Jika dibiarkan berjalan sepenuhnya mengikuti logika pasar dan algoritma, pekerjaan ojol berisiko semakin rentan dan tidak berkelanjutan. Namun jika diiringi dengan regulasi, transparansi, dan perlindungan sosial, pekerjaan ini dapat menjadi fondasi bagi masa depan kerja digital yang lebih adil.</p>
            <p className='article-text6 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Masa depan pekerjaan ojol bukan semata soal teknologi, tetapi soal pilihan nilai. Apakah kemajuan digital akan digunakan untuk meningkatkan kesejahteraan pekerja, atau justru untuk menekan mereka dalam sistem yang semakin tak kasatmata. Jawaban atas pertanyaan ini tidak hanya akan menentukan nasib jutaan pengemudi ojol, tetapi juga arah masa depan dunia kerja di era digital.</p>    
        </div>
    </section>
  )
}

export default SectionArticle6