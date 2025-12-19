import image1 from '../assets/image-7.png'
import image2 from '../assets/image-8.png'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SectionArticle4 = () => {
    useGSAP(() => {
            const targets = gsap.utils.toArray([".article-text4", ".article-img4"]);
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
            <h1 className='article-text4 text-justify text-lg font-semibold md:text-xl lg:text-2xl'>Mitra atau Pekerja? Sampai Kapan Ambiguitas Status Ojol Dipertahankan?</h1>
            <p className='article-text4 mb-3 italic text-sm md:text-md lg:text-lg lg:mb-10 text-justify'>Fashli Jannatin</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Ojek online telah mengubah cara masyarakat Indonesia bergerak dan beraktivitas. Dengan satu aplikasi di ponsel, seseorang bisa memesan transportasi, mengirim barang, hingga membeli makanan. Di balik kemudahan itu, terdapat jutaan pengemudi ojek online yang setiap hari bekerja di jalanan, bergantung pada sistem digital yang mengatur hidup mereka.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Namun, di tengah pesatnya pertumbuhan ekonomi digital, satu persoalan mendasar terus muncul dan belum pernah benar-benar diselesaikan: status kerja pengemudi ojek online. Perusahaan aplikasi menyebut mereka sebagai mitra, bukan pekerja. Istilah ini memberi kesan hubungan yang setara dan fleksibel. Tetapi realitas di lapangan menunjukkan gambaran yang jauh lebih rumit.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Para pengemudi menjalankan kewajiban yang menyerupai pekerja formal—mematuhi aturan, menjaga performa, dan tunduk pada sanksi—tanpa mendapatkan perlindungan yang seharusnya melekat pada status pekerja. Ambiguitas inilah yang menjadi sumber benturan antara regulasi dan realitas kerja pengemudi ojek online.</p>
            
            <h1 className='article-text4 text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Fleksibilitas yang Tidak Sepenuhnya Bebas</h1>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Andri, pengemudi Gojek yang telah bergabung sejak 2015, mengakui bahwa fleksibilitas masih menjadi alasan banyak orang memilih pekerjaan ini. Ia bisa menentukan kapan ingin bekerja dengan menyalakan atau mematikan aplikasi. Namun, fleksibilitas tersebut tidak serta-merta berarti kebebasan penuh.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Dalam praktiknya, pengemudi tetap berada di bawah kendali sistem aplikasi. Order datang secara acak, dan pengemudi tidak bisa memilih secara bebas. Untuk tetap mendapatkan order, mereka harus menjaga rating, menerima pesanan secara konsisten, dan mengikuti standar layanan yang ditetapkan perusahaan.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>“Kalau ada komplain dari customer, bisa langsung kena peringatan. Bahkan ada yang langsung putus mitra,” kata Andri. Menurutnya, sistem sanksi sering kali tidak transparan. Pengemudi bisa kehilangan akses kerja hanya karena satu kesalahan, bahkan tanpa penjelasan yang memadai.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Situasi ini menunjukkan bahwa meskipun disebut mitra, pengemudi tidak sepenuhnya berdiri sejajar dengan perusahaan. Ada relasi kuasa yang timpang, di mana perusahaan memiliki kontrol besar melalui sistem digital, sementara pengemudi hanya bisa menerima atau keluar dari sistem.</p>
            
            <h1 className='article-text4 text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Kewajiban Kerja Tanpa Perlindungan</h1>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Sebagai mitra, pengemudi tidak dianggap sebagai pekerja. Konsekuensinya, perusahaan tidak memiliki kewajiban memberikan perlindungan kerja sebagaimana perusahaan terhadap karyawannya. Padahal, kewajiban yang dijalankan pengemudi sangat nyata.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Pengemudi harus siap bekerja dalam jam panjang, menghadapi risiko kecelakaan, cuaca buruk, dan tekanan di jalan. Jika terjadi kecelakaan atau sakit, pengemudi harus menanggung sendiri seluruh dampaknya. Tidak ada jaminan kecelakaan kerja yang wajib, tidak ada cuti sakit berbayar, dan tidak ada kepastian penghasilan minimum.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Dalam banyak kasus, pengemudi bahkan harus menggunakan asuransi kesehatan pribadi. Ketika pendapatan menurun, tidak ada mekanisme perlindungan yang bisa membantu mereka bertahan. Semua risiko ditanggung individu, sementara perusahaan tetap beroperasi dan memperoleh keuntungan dari sistem.</p>
            
            <h1 className='article-text4 text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Pendapatan yang Tidak Pasti</h1>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Masalah perlindungan semakin terasa ketika berbicara soal pendapatan. Penghasilan pengemudi sangat bergantung pada jumlah order dan skema insentif yang ditentukan sepihak oleh perusahaan. Skema ini bisa berubah sewaktu-waktu tanpa melibatkan pengemudi dalam proses pengambilan keputusan.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Survei Balitbang Kementerian Perhubungan tahun 2022 menunjukkan bahwa mayoritas pengemudi memperoleh pendapatan harian Rp50 ribu hingga Rp100 ribu. Pada saat yang sama, biaya operasional harian—seperti bensin, perawatan motor, dan kebutuhan kerja—berada di kisaran yang hampir sama. Artinya, keuntungan bersih yang diperoleh pengemudi sangat tipis.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Bagi lebih dari separuh pengemudi, ojek online adalah pekerjaan utama. Ketika pendapatan menurun, dampaknya langsung terasa pada kebutuhan sehari-hari keluarga. Dalam kondisi seperti ini, status mitra menjadi semakin problematis karena tidak ada jaring pengaman sosial yang melindungi pengemudi dari risiko ekonomi.</p>

            <img src={image1} alt="" className='article-img4 w-[1000px] my-4 md:my-6 lg:my-15'/>
            
            <h1 className='article-text4 text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Regulasi yang Belum Menyentuh Inti Persoalan</h1>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Pemerintah sebenarnya telah mengeluarkan sejumlah regulasi untuk mengatur ojek online. Salah satunya melalui Keputusan Menteri Perhubungan Nomor KP 667 Tahun 2022 yang mengatur struktur tarif dan membatasi potongan aplikator maksimal 20 persen. Regulasi ini bertujuan melindungi pengemudi dari potongan berlebihan.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Namun, aturan tersebut masih terbatas pada aspek tarif dan teknis transportasi. Regulasi belum menyentuh hubungan kerja antara pengemudi dan perusahaan aplikasi. Padahal, persoalan status kerja inilah yang menjadi sumber utama ketimpangan.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Peneliti ekonomi digital dari BRIN, Sigit Setiawan, menilai bahwa negara belum sepenuhnya memahami cara kerja ekonomi digital. “Pendapatan si driver itu tergantung algoritma,” ujarnya. Sistem algoritma menentukan siapa mendapat order, seberapa sering order masuk, dan seberapa besar peluang pengemudi memperoleh insentif.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Masalahnya, algoritma ini tidak transparan dan tidak diregulasi. Driver tidak tahu bagaimana sistem bekerja atau mengapa penghasilannya bisa turun drastis. Ketika terjadi masalah, perusahaan bisa dengan mudah menyalahkan sistem. “Algoritma itu jadi kambing hitam,” kata Sigit.</p>

            <h1 className='article-text4 text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Algoritma sebagai Pengendali Kerja</h1>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Dalam ekonomi digital, algoritma berperan seperti manajer tak terlihat. Ia mengatur jam kerja, menentukan beban kerja, dan mempengaruhi pendapatan pengemudi. Namun berbeda dengan manajer dalam hubungan kerja formal, algoritma tidak bisa diajak berdialog atau dimintai pertanggungjawaban.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Pengemudi hanya bisa menyesuaikan diri. Mereka bekerja lebih lama, mengejar insentif, dan mengikuti pola yang ditentukan sistem. Ketika order sepi, mereka tidak tahu apakah itu karena sistem, persaingan, atau perubahan kebijakan.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Menurut Sigit, kondisi ini menciptakan ketimpangan nilai ekonomi. Perusahaan platform bisa terus bertahan dan mencari keuntungan, sementara pengemudi berada dalam posisi yang semakin lemah. “Perusahaan itu akan sangat sustain, marginnya sekecil apa pun dia bisa nyari,” ujarnya.</p>
            
            <h1 className='article-text4 text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Terjebak dalam Economy Trap</h1>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Pada awal kemunculannya, ojek online membuka pasar baru dan menjadi harapan bagi banyak pekerja sektor informal. Banyak pengemudi yang awalnya bisa memperoleh pendapatan cukup besar. Namun seiring waktu, kondisi tersebut berubah.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Jumlah pengemudi terus bertambah, persaingan semakin ketat, dan insentif semakin berkurang. Sigit menyebut kondisi ini sebagai economy trap. Pengemudi masuk ke sistem ekonomi digital dengan harapan peningkatan kesejahteraan, tetapi justru terjebak dalam pekerjaan dengan jam kerja panjang dan pendapatan tidak stabil.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>“Posisi dari para pengemudi itu menjadi lebih rendah lagi,” ujar Sigit. Tanpa regulasi yang jelas, pengemudi terus berada di posisi rentan, sementara perusahaan tetap diuntungkan oleh fleksibilitas sistem.</p>
            
            <img src={image2} alt="" className='article-img4 w-[1000px] my-4 md:my-6 lg:my-15'/>
            
            <h1 className='article-text4 text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Status Abu-Abu yang Menguntungkan Perusahaan</h1>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Ambiguitas status kerja ini pada akhirnya lebih menguntungkan perusahaan. Dengan menyebut pengemudi sebagai mitra, perusahaan bisa menghindari kewajiban sebagai pemberi kerja. Tidak ada kewajiban membayar upah minimum, memberikan jaminan sosial, atau menyediakan perlindungan kerja jangka panjang.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Di sisi lain, perusahaan tetap memiliki kontrol besar melalui sistem aplikasi dan algoritma. Pengemudi harus mengikuti aturan, menerima sanksi, dan bergantung pada sistem untuk mendapatkan penghasilan. Hubungan ini menciptakan ketimpangan kuasa yang sulit diseimbangkan tanpa campur tangan regulasi. </p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Pemerintah berada dalam dilema. Ekonomi digital dipandang sebagai motor pertumbuhan dan pencipta lapangan kerja. Namun tanpa regulasi yang jelas, jutaan pekerja platform berisiko terus bekerja dalam kondisi yang tidak aman dan tidak berkelanjutan.</p>
            
            <h1 className='article-text4 text-justify font-semibold mb-2 self-start text-lg md:text-xl lg:text-2xl'>Sampai Kapan Ambiguitas Ini Dipertahankan?</h1>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Pertanyaan tentang status pengemudi ojek online kini semakin mendesak. Jika pengemudi diwajibkan memenuhi standar layanan, tunduk pada sanksi, dan menggantungkan penghasilan pada sistem perusahaan, maka sulit mengatakan bahwa mereka sepenuhnya mitra yang bebas.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Tanpa kejelasan status kerja, benturan antara regulasi dan realitas lapangan akan terus terjadi. Pemerintah mengatur tarif, perusahaan mengendalikan algoritma, sementara pengemudi tetap berada di posisi paling lemah dalam rantai ekonomi digital.</p>
            <p className='article-text4 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Ke depan, diperlukan keberanian untuk mendefinisikan ulang hubungan kerja dalam ekonomi digital. Apakah pengemudi tetap disebut mitra, atau perlu ada kategori baru yang menjamin perlindungan dasar sebagai pekerja platform. Tanpa langkah tersebut, kesejahteraan jutaan pengemudi ojek online akan terus berada dalam ketidakpastian, meskipun roda ekonomi digital terus bergerak maju.</p>
            
        </div>
    </section>
  )
}

export default SectionArticle4