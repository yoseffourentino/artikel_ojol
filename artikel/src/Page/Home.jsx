import Banner from "../Components/Banner"
import Artikel from "../Components/Artikel"
import Video from "../Components/Video"
import Infografis from '../Components/Infografis'

const Home = () => {
  return (
    <div className='bg-[#f5fab4]'>
        <Banner />
        <Artikel />
        <Infografis />
        <Video />
    </div>
  )
}

export default Home