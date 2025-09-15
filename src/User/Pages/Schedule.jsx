import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import Header from '../../User/Components/Header';
import Footer from '../../User/Components/Footer';
import { PickupAPI } from '../../Services/allAPIs';
import { useNavigate } from 'react-router-dom';


function Schedule() {
    const [name, setName] = useState('')    
    const [phone, setPhone] = useState('')
    const [address, setAddress] = useState('')
    const [wasteType, setWasteType] = useState('')
    const [date, setDate] = useState('')
    const [time, setTime] = useState('')

    const navigate = useNavigate();

    const handleSubmit = async () => {
        if (!name || !phone || !address || !wasteType || !date || !time ) {
            Swal.fire({
                title: 'All fields required',
                text: 'Please fill out all the fields before submitting ❗',
                icon: 'warning',
                confirmButtonColor: '#d33',
                confirmButtonText: 'OK'
            });

        }

        try {
            const token = sessionStorage.getItem('token');
            const reqheaders = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            const reqBody = {
                username: name,
                phone,
                address,
                wasteType,
                date,
                timeSlot: time
            };

            const result = await PickupAPI(reqBody, reqheaders)
            console.log(result);


            if (result.status === 200) {
                Swal.fire({
                    text: 'Pickup scheduled successfully!',
                    icon: 'success',
                    confirmButtonColor: '#1f3b15ff',
                    confirmButtonText: 'OK'
                });

                // Clear form fields
                setName('');
                setPhone('');
                setAddress('');
                setWasteType('');
                setDate('');
                setTime('');

                navigate('/feedback')
            }
        } catch (error) {
            console.log(error);
            Swal.fire({
                title: 'Error',
                text: 'Something went wrong while submitting the form.',
                icon: 'error',
                confirmButtonColor: '#d33',
                confirmButtonText: 'OK'
            });
        }
    };

    const todaydate = new Date().toISOString().slice(0, 10);
    const currentTime = new Date().getHours();
    useEffect(() => {
  setDate(todaydate)
}, [])

    return (
        <div>
            <Header />
            <div className="min-h-screen bg-green-50 px-4 py-8">
                <h2 className="text-3xl font-bold text-center mb-6 text-green-700" >Schedule a Pickup</h2>

                <div className="max-w-xl mx-auto bg-white p-6 rounded shadow ">
                    <div>
                        <label className="block font-semibold text-gray-700 mt-4">Name<span className='text-red-500'>*</span></label>
                        <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded px-3 py-2 bg-green-100" required />
                    </div>

                    <div>
                        <label className="block font-semibold text-gray-700 mt-4">Phone<span className='text-red-500'>*</span></label>
                        <input type="text" placeholder="Enter your phone number" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border rounded px-3 py-2 bg-green-100" required />
                    </div>

                    <div>
                        <label className="block font-semibold text-gray-700 mt-4">Address<span className='text-red-500'>*</span></label>
                        <input type="text" placeholder="Enter your pickup address" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full border rounded px-3 py-2 bg-green-100" required />
                    </div>

                    <div>
                        <label className="block font-semibold text-gray-700 mt-4">Waste Type<span className='text-red-500'>*</span></label>
                        <select name="waste" id="waste" value={wasteType} onChange={(e) => setWasteType(e.target.value)} className="w-full border rounded px-3 py-2 bg-green-100 text-gray-700" required>
                            <option value="" >Select the type</option>
                            <option value="Organic Waste">Organic Waste – food scraps, garden waste</option>
                            <option value="Recyclable Waste">Recyclable Waste – paper, plastic, glass, metals</option>
                            <option value="Non-Recyclable Waste">Non-Recyclable / General Waste – sanitary items, broken ceramics, fashion jewellery</option>
                            <option value="Hazardous Waste">Hazardous Waste (only basic) – batteries, expired medicine, used medicine covers</option>
                            <option value="E-Waste">E-Waste – old phones, cables, bulbs, electronic items</option>
                            <option value="Textile Waste">Textile Waste – old clothes, curtains, bedsheets</option>
                            <option value="Plastic Waste">Plastic Waste – wrappers, bottles, bags</option>
                            <option value="Battery Waste">Battery Waste – phone or toy batteries</option>
                            <option value="Construction Waste">Construction Waste – bricks, cement, wood</option>
                            <option value="Other Waste">Others</option>
                        </select>
                    </div>
                    <div>
                        <label className="block font-semibold text-gray-700  mt-4">Preferred Date<span className='text-red-500'>*</span></label>
                        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full border rounded px-3 py-2 bg-green-100 text-gray-700" required min={todaydate} />
                    </div>

                    <div>
                        <label className="block font-semibold mt-4 text-gray-700">Preferred Time Slot<span className='text-red-500'>*</span></label>
                        <select value={time} onChange={(e) => setTime(e.target.value)} className="w-full border rounded px-3 py-2 bg-green-100 text-gray-700">
                            <option value="">Select your preferred time </option>
                            <option value="8am - 10am" disabled={date === todaydate && currentTime >= 7}>8am - 10am</option>
                            <option value="10am - 12pm" disabled={date === todaydate && currentTime >= 9}>10am - 12pm</option>
                            <option value="2pm - 4pm" disabled={date === todaydate && currentTime >= 13}>2pm - 4pm</option>
                        </select>
                    </div>

                    <div className="text-center mt-4">
                        <button onClick={handleSubmit} className="bg-green-700 hover:bg-green-900 text-white px-6 py-2 rounded shadow"> Submit</button>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default Schedule;
