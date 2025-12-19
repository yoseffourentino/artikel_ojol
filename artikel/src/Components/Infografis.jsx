import React, { useLayoutEffect, useRef } from 'react'
import image1 from '../assets/grafis-1.png'
import image2 from '../assets/grafis-2.png'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

const Infografis = () => {
  const el = useRef();

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const targets = gsap.utils.toArray(["p", "img", "h1"]);
      targets.forEach((target) => {
        gsap.fromTo(target,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: target,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={el} className='relative overflow-hidden px-3'>
        <div className='flex flex-col gap-5 max-w-[1300px] mx-auto py-10 items-center'>
            
            <img src={image1} alt="" className='w-[700px]
            lg:my-5'/>
            
            <p className='text-justify text-sm max-w-[350px] md:text-lg md:max-w-[700px] lg:text-xl lg:max-w-[1400px]'>Infografis ini merangkum hasil Survei Balitbang Kementerian Perhubungan terhadap 2.016 pengemudi ojek online di Jabodetabek pada 13–20 September 2022 untuk memotret kondisi pascapenyesuaian tarif. Mayoritas responden adalah laki-laki (81 persen), berusia 20–30 tahun, dengan 39,38 persen baru bergabung kurang dari satu tahun. Lebih dari separuh menjadikan ojek online sebagai pekerjaan utama (54 persen). Pendapatan harian pengemudi umumnya berada di kisaran Rp50–100 ribu, hampir setara dengan biaya operasional, sehingga margin keuntungan sangat tipis. Setelah tarif baru diberlakukan, jumlah pesanan menurun signifikan, memperparah tekanan ekonomi pengemudi dan menegaskan perlunya evaluasi kebijakan tarif serta perlindungan kesejahteraan mereka.</p>
        
        </div>
    </section>
  )
}

export default Infografis