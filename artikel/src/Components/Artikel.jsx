import React, { useState } from 'react'
import SectionArticle1 from './SectionArticle1';
import SectionArticle2 from './SectionArticle2';
import SectionArticle3 from './SectionArticle3';
import SectionArticle4 from './SectionArticle4';
import SectionArticle5 from './SectionArticle5';
import SectionArticle6 from './SectionArticle6';
import Dropdown from './Dropdown';

const Artikel = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <article className='max-w-[1400px] mx-auto px-4 py-10 flex flex-col gap-6'>
        {/* Section 1 */}
        <Dropdown title="Riset & Bukti Ilmiah">
            <SectionArticle1 />
        </Dropdown>

        {/* Section 2 */}
        <Dropdown title="Algoritma & Kontrol Kerja">
            <SectionArticle2 />
        </Dropdown>
        
        {/* Section 3 */}
        <Dropdown title="Ketimpangan Ekonomi Digital">
            <SectionArticle3 />
        </Dropdown>
        
        {/* Section 4 */}
        <Dropdown title="Status Kerja & Regulasi">
            <SectionArticle4 />
        </Dropdown>
        
        {/* Section 5 */}
        <Dropdown title="Risiko & Biaya Sosial">
            <SectionArticle5 />
        </Dropdown>
        
        {/* Section 6 */}
        <Dropdown title="Masa Depan Pekerjaan">
            <SectionArticle6 />
        </Dropdown>
        
    </article>
  )
}

export default Artikel