import image1 from '../assets/image-9.png'
import image2 from '../assets/image-10.png'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SectionArticle5 = () => {
    useGSAP(() => {
            const targets = gsap.utils.toArray([".article-text5", ".article-img5"]);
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
            <h1 className='article-text5 text-justify text-lg font-semibold md:text-xl lg:text-2xl'>Ojol: Pendapatan Tipis, Risiko Tinggi</h1>
            <p className='article-text5 mb-3 italic text-sm md:text-md lg:text-lg lg:mb-10 text-justify'>Reniati Noor Q</p>
            <p className='article-text5 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Jakarta — Layanan ojek online telah menjadi bagian penting mobilitas masyarakat. Namun, di balik kemudahan yang ditawarkan aplikasi, para pengemudi menghadapi tekanan ekonomi dan risiko sosial yang besar.</p>
            <p className='article-text5 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Pertumbuhan ekonomi digital mendorong lonjakan jumlah pengemudi ojek online. Gabungan Aksi Roda Dua (GARDA) Indonesia memperkirakan jumlah pengemudi pada 2020 telah melampaui 4 juta orang. Kementerian Perhubungan mencatat jumlah mitra ojek online kini mencapai lebih dari 7 juta orang. Bertambahnya pengemudi memperketat persaingan dan berdampak langsung pada pendapatan individu.</p>
            <p className='article-text5 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Survei Badan Penelitian dan Pengembangan (Balitbang) Kementerian Perhubungan pada 2022 terhadap 2.016 pengemudi di Jabodetabek menunjukkan bahwa 54 persen pengemudi menjadikan ojek online sebagai pekerjaan utama. Artinya, sektor ini menjadi sumber penghidupan, bukan sekadar pekerjaan sambilan.</p>
            <p className='article-text5 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Namun, pendapatan yang diperoleh relatif terbatas. Sekitar 50,10 persen pengemudi hanya memperoleh pendapatan harian Rp50 ribu hingga Rp100 ribu. Pada saat yang sama, 44,10 persen responden mengeluarkan biaya operasional harian pada kisaran yang sama. Biaya tersebut meliputi bahan bakar, perawatan kendaraan, dan kebutuhan operasional lainnya. Kondisi ini membuat keuntungan bersih pengemudi sangat tipis.</p>
            
            <img src={image1} alt="" className='article-img5 w-[1000px] my-4 md:my-6 lg:my-15'/>
            
            <p className='article-text5 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Tekanan ekonomi semakin terasa setelah penyesuaian tarif. Sebelum tarif baru diberlakukan, mayoritas pengemudi menerima 5 – 10 pesanan per hari. Setelahnya, 55,65 persen pengemudi hanya menerima kurang dari 5 pesanan per hari. Penurunan jumlah pesanan ini memaksa pengemudi memperpanjang jam kerja demi mengejar pendapatan, tanpa kepastian hasil.</p>
            <p className='article-text5 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Di sisi lain, sistem kerja pengemudi sepenuhnya dikendalikan aplikasi. Andri, pengemudi Gojek sejak 2015, menyebut pembagian order kini bersifat acak dan tidak bisa dipilih. “Kita tinggal terima order. Semua ditentukan sistem,” ujarnya. Perusahaan aplikasi berperan sebagai perantara antara pengemudi dan pelanggan, sekaligus mengambil potongan dari setiap transaksi.</p>
            <p className='article-text5 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Ketergantungan pada algoritma membuat pengemudi tidak memiliki kendali atas distribusi order dan insentif. Algoritma juga menjadi dasar pemberian sanksi. Komplain pelanggan dapat berujung pada peringatan, suspend, bahkan pemutusan kemitraan, sering kali tanpa penjelasan yang jelas.</p>
            <p className='article-text5 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Risiko kerja tersebut tidak diimbangi dengan perlindungan sosial yang memadai. Dengan status sebagai mitra, pengemudi ojek online tidak mendapatkan jaminan ketenagakerjaan, asuransi kerja yang layak, maupun perlindungan pendapatan minimum. Seluruh risiko kecelakaan dan kesehatan ditanggung sendiri oleh pengemudi.</p>

            <img src={image2} alt="" className='article-img5 w-[1000px] my-4 md:my-6 lg:my-15'/>
            
            <p className='article-text5 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Sigit Setiawan Akademisi dari Badan Riset dan Inovasi Nasional (BRIN) menilai bahwa ekonomi digital pada awalnya memang membuka pasar baru dan meningkatkan aktivitas ekonomi. Namun, dalam jangka panjang, posisi pengemudi justru melemah. “Pendapatan pengemudi sangat bergantung pada algoritma, sementara algoritma itu sendiri belum diregulasi,” ujarnya. Kondisi ini berpotensi menjerat pengemudi dalam economy trap dengan pendapatan stagnan dan risiko tinggi.</p>
            <p className='article-text5 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Pemerintah telah menetapkan aturan tarif dan membatasi potongan aplikator melalui Keputusan Menteri Perhubungan Nomor KP 667 Tahun 2022. Namun, regulasi tersebut belum menyentuh transparansi algoritma yang menentukan distribusi order dan pendapatan pengemudi.</p>
            <p className='article-text5 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Situasi ini memicu gelombang aksi protes di berbagai daerah sepanjang 2025. Ribuan pengemudi menuntut pembagian hasil yang lebih adil, perlindungan sosial, dan regulasi yang berpihak pada pekerja platform.</p>
            <p className='article-text5 mb-3 text-sm md:text-lg lg:text-xl text-justify'>Tanpa pembaruan kebijakan yang adaptif, kemudahan layanan ojek online akan terus dibangun di atas risiko dan biaya sosial yang ditanggung para pengemudi.</p>    
        </div>
    </section>
  )
}

export default SectionArticle5