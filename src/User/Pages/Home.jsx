import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, Typography, Button } from '@mui/material';
import Header from '../../User/Components/Header';
import Footer from '../../User/Components/Footer';
import img1 from '../../assets/img1.jpg';


function Home() {
  return (
    <div>
      <Header />

      <section className="px-4 pt-6 pb-4 md:px-12 lg:px-24 dark:bg-black dark:text-white" >
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-green-700 py-3 mb-4">
              EcoGuardian – Efficient Waste Management Solutions
            </h1>
            <p className="text-grey-500 text-lg mb-6">
              Discover how EcoGuardian is revolutionizing waste management through innovative and sustainable practices for a cleaner future.
            </p>
            <Link to="/schedule">
              <Button variant="contained" sx={{ backgroundColor: '#2e7d32' }} className='mt-8'>
                Schedule your pick up Now!
              </Button>
            </Link>
          </div>
          <div className="text-center">
            <img src={img1} alt="EcoGuardians" className="w-full max-w-[600px] rounded-xl shadow-md mx-auto" />
          </div>
        </div>
      </section>

      {/* Cards Section */}
      <section className=" py-6 px-6 md:px-24">
        <Typography variant="h4" align="center" color="green" fontWeight="bold" gutterBottom>
          Why Waste Management Matters
        </Typography>
        <div className="grid md:grid-cols-3 gap-6 mt-8 ">
          <Card
            sx={{
              boxShadow: 3,
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: 6,
                backgroundColor: '#e1e6f1ff'
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom className='text-green-700'>Environmental Impact</Typography>
              <Typography variant="body2">
                Waste reduction helps lower pollution, protect wildlife, and reduce greenhouse gases.
              </Typography>
            </CardContent>
          </Card>

          <Card
            sx={{
              boxShadow: 3,
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: 6,
                backgroundColor: '#e1e6f1ff'
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom className='text-green-700'>Health Benefits</Typography>
              <Typography variant="body2">
                Clean environments reduce disease risks and improve public well-being.
              </Typography>
            </CardContent>
          </Card>

          <Card
            sx={{
              boxShadow: 3,
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: 6,
                backgroundColor: '#e1e6f1ff'
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom className='text-green-700'>Community Impact</Typography>
              <Typography variant="body2">
                Educating and involving communities in waste management fosters shared responsibility.
              </Typography>
            </CardContent>
          </Card>
        </div>
      </section>


      {/*  Gallery Section */}
      <section className=" py-12 px-4 md:px-24">
        <h2 className="text-2xl md:text-3xl font-bold text-green-700 text-center mb-6">
          Learn Through Videos
        </h2>

        <div className="relative overflow-x-auto flex gap-6 scrollbar-hide scroll-smooth">
          {/* Video 1 */}
          <div className="min-w-[300px] md:min-w-[500px] flex-shrink-0 shadow-md rounded-md overflow-hidden">
            <iframe
              className="w-full aspect-video"
              src="https://www.youtube.com/embed/K6ppCC3lboU?si=SC6qEMJbWz5W-8e1"
              title="Waste Video 1"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          {/* Video 2 */}
          <div className="min-w-[300px] md:min-w-[500px] flex-shrink-0 shadow-md rounded-md overflow-hidden">
            <iframe
              className="w-full aspect-video"
              src="https://www.youtube.com/embed/TwWg3G2-ZEI?si=Vq2NQ6xVWXiJETzm"
              title="Waste Video 2"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          {/* Video 3 */}
          <div className="min-w-[300px] md:min-w-[500px] flex-shrink-0 shadow-md rounded-md overflow-hidden">
            <iframe
              className="w-full aspect-video"
              src="https://www.youtube.com/embed/xpAnLXc_bIU?si=w9KgFa34o-zxy3Yw"
              title="Waste Video 3"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>


      {/* Call to Action */}
      <section className="flex justify-center py-5">
        <div className="bg-green-700 text-white text-center px-5 py-3 rounded-xl shadow-lg max-w-xl w-full">
          <h2 className="text-2xl font-bold mb-4">Be Part of the Solution</h2>
          <p className="mb-6">Join hands with EcoGuardian to protect our planet from waste overload.</p>
          <Link to="/schedule">
            <Button
              variant="contained"
              sx={{
                backgroundColor: '#ffffff',
                color: '#308434ff',
                fontWeight: 'bold',
                '&:hover': {
                  backgroundColor: '#f0f0f0',
                },
              }}
            >
              Join in our WhatsApp community
            </Button>
          </Link>
        </div>
      </section>
      <section className="py-3 px-6 md:px-24">
        <h2 className="text-3xl font-bold text-green-600 text-center mb-3">
          Are We Destroying Nature?
        </h2>
        <p className="text-lg text-gray-600 mb-6 text-center">
          This is the harsh reality. But we can still change the future — starting <b>TODAY...</b>
        </p>

        <div className="grid md:grid-cols-3 gap-10 ">
          {/* Image 1 */}
          <div className="flex flex-col items-center transform transition-transform duration-300 ease-in-out hover:scale-105">
            <img
              src="https://cdn.pixabay.com/photo/2023/09/14/09/07/pollution-8252588_1280.jpg"
              alt="Trash harming nature"
              className="rounded-lg shadow-lg mb-4 w-full max-w-md h-64 object-cover"
            />
            <p className="text-gray-500 text-center max-w-sm">
              Piles of uncollected trash polluting the land, harming our environment and health.
            </p>
          </div>

          {/* Image 2 */}
          <div className="flex flex-col items-center transform transition-transform duration-300 ease-in-out hover:scale-105">
            <img
              src="https://cdn.pixabay.com/photo/2023/02/25/06/35/plastic-garbage-7812447_1280.jpg"
              alt="Plastic in ocean"
              className="rounded-lg shadow-lg mb-4 w-full max-w-md h-64 object-cover"
            />
            <p className="text-gray-500 text-center max-w-sm">
              Plastic floating in oceans—endangering marine life and contaminating food chains.
            </p>
          </div>

          {/* Image 3 */}
          <div className="flex flex-col items-center transform transition-transform duration-300 ease-in-out hover:scale-105">
            <img
              src="https://cdn.pixabay.com/photo/2014/04/25/16/04/garbage-331929_1280.jpg"
              alt="Trash harming nature"
              className="rounded-lg shadow-lg mb-4 w-full max-w-md h-64 object-cover"
            />
            <p className="text-gray-500 text-center max-w-sm">
              Piles of uncollected trash polluting the land, harming our environment and health.
            </p>
          </div>

          {/* Image 4 */}
          <div className="flex flex-col items-center transform transition-transform duration-300 ease-in-out hover:scale-105">
            <img
              src="https://cdn.pixabay.com/photo/2022/01/16/07/34/dump-6941409_1280.jpg"
              alt="Trash harming nature"
              className="rounded-lg shadow-lg mb-4 w-full max-w-md h-64 object-cover"
            />
            <p className="text-gray-500 text-center max-w-sm">
              Piles of uncollected trash polluting the land, harming our environment and health.
            </p>
          </div>

          {/* Image 5 */}
          <div className="flex flex-col items-center transform transition-transform duration-300 ease-in-out hover:scale-105">
            <img
              src="https://cdn.pixabay.com/photo/2020/02/17/06/00/pollution-4855507_1280.jpg"
              alt="Contaminated nature"
              className="rounded-lg shadow-lg mb-4 w-full max-w-md h-64 object-cover"
            />
            <p className="text-gray-500 text-center max-w-sm">
              Rivers turned into waste dumps—destroying ecosystems and natural beauty.
            </p>
          </div>

          {/* Image 6 */}
          <div className="flex flex-col items-center transform transition-transform duration-300 ease-in-out hover:scale-105">
            <img
              src="https://cdn.pixabay.com/photo/2016/11/21/15/42/disposal-1846033_1280.jpg"
              alt="Pollution effects"
              className="rounded-lg shadow-lg mb-4 w-full max-w-md h-64 object-cover"
            />
            <p className="text-gray-500 text-center max-w-sm">
              Nature suffers because of unmanaged waste. Every choice we make matters.
            </p>
          </div>
        </div>


        {/* Call to Action */}
        <div className="text-center mt-10">
          <Link to={'/recycle'}>
            <Button
              variant="contained"
              sx={{
                backgroundColor: '#2e7d32',
                fontWeight: 'bold',
                '&:hover': { backgroundColor: '#276c2e' },
              }}
            >
              Learn more recycle tips
            </Button></Link>

        </div>
      </section>


      <Footer />
    </div>
  );
}

export default Home;
