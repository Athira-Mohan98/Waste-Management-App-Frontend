import React from 'react'
import Header from '../../User/Components/Header';
import Footer from '../../User/Components/Footer';
import { FaSearch } from 'react-icons/fa';
import { SearchContext } from '../../Context/ContextShare'
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';



function Recycle() {

  const { SearchKey, setSearchKey } = useContext(SearchContext)
  const [Highlighted, sethighlighted] = useState("")
  const navigate = useNavigate();

  const handleSearch = () => {
    const token = sessionStorage.getItem("token")
    if (SearchKey == "") {
      toast.warn("Please enter the search details")
    } else if (!token) {
      toast.warn("Please login")
      navigate('/login')
    } else if (SearchKey && token) {
      sethighlighted(SearchKey.toLowerCase())
    } else {
      toast.error("something went wrong")
    }
  }


  return (
    <div>
      <Header />
      <div className=' py-8 px-4 md:px-12 min-h-screen' >
        <div className='w-full max-w-md mx-auto'>
          <h2 className='text-4xl font-bold text-green-700 mb-6 text-center'>
            Recycling Tips
          </h2>

          <div className='flex items-center bg-white border border-green-500 rounded-full shadow-md overflow-hidden'>
            <input type="text" placeholder='Search for the tips and use it for your life ...' className='flex-grow px-4 py-2 outline-none' onChange={e => setSearchKey(e.target.value)} value={SearchKey} />
            <button onClick={handleSearch}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-2 py-2 rounded-full transition duration-200"
            >
              <FaSearch className="text-white" />
              <span className="font-medium">Search</span>
            </button>
          </div>
        </div>

        <div className={`bg-blue-100 text-gray-800 p-6 rounded-xl shadow-md mb-6 mt-6 ${Highlighted && "general recycling tips".includes(Highlighted) ? "highlight" : ""
          }`}>

          <h2 className="text-2xl font-semibold mb-3">General Recycling Tips</h2>
          <ul>
            <li>Rinse containers before recycling — no leftover food or liquid!</li>
            <li>Don’t bag recyclables — always put them loose in the bin.</li>
            <li>Know your local rules — recycling guidelines vary by city.</li>
            <li>Avoid "wish-cycling" — if you're unsure it's recyclable, don’t toss it in.</li>
            <li>Remove caps and lids from bottles or containers.</li>
          </ul>
        </div>
        <div className={`bg-green-100 text-gray-800 p-6 rounded-xl shadow-md mb-6 mt-6 ${Highlighted && "plastic recycling tips".includes(Highlighted) ? "highlight" : ""
          }`}>
          <h2 className="text-2xl font-semibold mb-3">Plastic Recycling Tips</h2>
          <ul>
            <li>Check for recycling codes (♳ to ♷) — only some types are accepted.</li>
            <li>Crush bottles to save space.</li>
            <li>Avoid soft plastics (like chip bags and cling film) — these aren't usually recyclable.</li>
            <li>Use reusable alternatives like metal water bottles or cloth bags.</li>
          </ul>
        </div>
        <div className={`bg-blue-100 text-gray-800 p-6 rounded-xl shadow-md mb-6 mt-6 ${Highlighted && "paper recycling tips".includes(Highlighted) ? "highlight" : ""
          }`}>
          <h2 className="text-2xl font-semibold mb-3">Paper Recycling Tips</h2>
          <ul>
            <li>No greasy paper (like pizza boxes) — these can’t be recycled.</li>
            <li>Shredded paper should be put in a clear bag if required by your local facility.</li>
            <li>Remove staples and paper clips if possible.</li>
          </ul>
        </div>
        <div className={`bg-green-100 text-gray-800 p-6 rounded-xl shadow-md mb-6 mt-6 ${Highlighted && "Metal recycling tips".includes(Highlighted) ? "highlight" : ""
          }`}>
          <h2 className="text-2xl font-semibold mb-3">Metal Recycling Tips</h2>
          <ul>
            <li>Clean cans and tins thoroughly.</li>
            <li>Aluminum foil is recyclable, but only if it's clean and in a ball.</li>
            <li>Don’t recycle paint cans or aerosols unless empty and accepted locally.</li>
          </ul>
        </div>
        <div className={`bg-blue-100 text-gray-800 p-6 rounded-xl shadow-md mb-6 mt-6 ${Highlighted && "glass recycling tips".includes(Highlighted) ? "highlight" : ""
          }`}>
          <h2 className="text-2xl font-semibold mb-3"> Glass Recycling Tips</h2>
          <ul>
            <li>Rinse glass bottles and jars before recycling.</li>
            <li>No broken glass, mirrors, or light bulbs in normal recycling bins.</li>
            <li>Sort by color if required in your area.</li>
          </ul>
        </div>
        <div className={`bg-green-100 text-gray-800 p-6 rounded-xl shadow-md mb-6 mt-6 ${Highlighted && "Clothes & Textiles".includes(Highlighted) ? "highlight" : ""
          }`}>
          <h2 className="text-2xl font-semibold mb-3">Clothes & Textiles</h2>
          <ul>
            <li>Donate clothes in good condition to charity or recycling centers.</li>
            <li>Repurpose old clothes into rags or craft materials.</li>
          </ul>
        </div>
        <div className={`bg-blue-100 text-gray-800 p-6 rounded-xl shadow-md mb-6 mt-6 ${Highlighted && "E-Waste & Batteries".includes(Highlighted) ? "highlight" : ""
          }`}>
          <h2 className="text-2xl font-semibold mb-3"> E-Waste & Batteries</h2>
          <ul>
            <li>Don’t throw batteries or electronics in the bin — find a local drop-off point.</li>
            <li>Label used batteries and store in a box until disposal.</li>
            <li>Delete personal data before recycling old phones or laptops.</li>
          </ul>
        </div>
        <div className={`bg-green-100 text-gray-800 p-6 rounded-xl shadow-md mb-6 mt-6 ${Highlighted && "Compostables".includes(Highlighted) ? "highlight" : ""
          }`}>
          <h2 className="text-2xl font-semibold mb-3">Compostables</h2>
          <ul>
            <li>Compost food scraps, vegetable peels, eggshells, etc.</li>
            <li>Don’t compost meat, dairy, or oily foods in basic home compost.</li>
            <li>Use compost for your garden or indoor plants.</li>
          </ul>
        </div>
      </div>
      <Footer />
      <ToastContainer />
    </div>
  )
}

export default Recycle
