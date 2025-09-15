import React, { useState } from 'react';
import Header from '../../User/Components/Header';
import Footer from '../../User/Components/Footer';
import Swal from 'sweetalert2';
import { ContactAPI } from '../../Services/allAPIs';


function Contact() {

    const [name, setname] = useState("")
    const [email, setemail] = useState("")
    const [phone, setphone] = useState("")
    const [city, setcity] = useState("")
    const [subject, setsubject] = useState("")
    const [message, setmessage] = useState("")
    const [age, setage] = useState("")

    const handleSubmit = async () => {
        if (!name || !email || !phone || !city || !subject || !message) {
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
                name,
                email,
                phone,
                city,
                subject,
                message,
                age 
            };

            const result = await ContactAPI(reqBody, reqheaders)
            console.log(result);


            if (result.status === 200) {
                Swal.fire({
                    text: 'Thank you for contacting us, We will surely look into this!',
                    icon: 'success',
                    confirmButtonColor: '#1f3b15ff',
                    confirmButtonText: 'OK'
                });

                // Clear form fields
                setname('');
                setemail('');
                setphone('');
                setcity('');
                setsubject('');
                setmessage('');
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

    return (
        <div>
            <Header />
            <div className="min-h-screen  px-4 py-10 flex items-center justify-center">
                <div className="p-8 rounded-2xl shadow-2xl w-full max-w-2xl transition-all duration-300 border border-green-300">
                    <h2 className="text-4xl font-extrabold text-green-700 text-center mb-6">Contact Us</h2>

                    <form className="space-y-5">
                        {/* Name */}
                        <div>
                            <label className="block text-green-800 font-semibold mb-1">Name</label>
                            <input value={name} onChange={(e) => setname(e.target.value)} type="text" placeholder="Enter your name" className="w-full px-4 py-2 rounded-lg border border-green-300 bg-green-100 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500 transition" />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-green-800 font-semibold mb-1">Email</label>
                            <input type="email" value={email} onChange={(e) => setemail(e.target.value)} placeholder="Enter your email" className="w-full px-4 py-2 rounded-lg border border-green-300 bg-green-100 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500 transition" />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-green-800 font-semibold mb-1">Phone</label>
                            <input type="tel" value={phone} placeholder="Enter your phone number" onChange={(e) => setphone(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-green-300 bg-green-100 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500 transition" />
                        </div>

                        {/* Location */}
                        <div>
                            <label className="block text-green-800 font-semibold mb-1">City</label>
                            <input type="text" value={city} placeholder="Your city or area" onChange={(e) => setcity(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-green-300 bg-green-100 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500 transition" />
                        </div>

                        {/* Subject */}
                        <div>
                            <label className="block text-green-800 font-semibold mb-1">Subject</label>
                            <select value={subject} onChange={(e) => setsubject(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-green-300 bg-green-100 text-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 transition">
                                <option value="">Select a subject</option>
                                <option value="Suggestion">Suggestion</option>
                                <option value="Report an Issue">Report an Issue</option>
                                <option value="Join as collection agent">Join as collection agent</option>
                            </select>
                            {subject === "Join as collection agent" && (
                                <div>
                                    <label className="block text-green-800 font-semibold mb-1 py-3">Age</label>
                                    <input type="number" value={age} onChange={(e) => setage(e.target.value)} placeholder="Enter your age"
                                        className="w-full px-4 py-2 rounded-lg border border-green-300 bg-green-100 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500 transition" required/>
                                </div>
                            )}
                        </div>

                        {/* Message */}
                        <div>
                            <label className="block text-green-800 font-semibold mb-1 py-2">Message</label>
                            <textarea value={message} onChange={(e) => setmessage(e.target.value)} placeholder="Enter your message" rows="4" className="w-full px-4 py-2 rounded-lg border border-green-300 bg-green-100 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500 transition"></textarea>
                        </div>

                        {/* Button */}
                        <div className="text-center">
                            <button onClick={handleSubmit} type="button" className="bg-green-600 hover:bg-green-800 text-white font-bold py-2 px-8 rounded-full shadow-lg transition duration-300">Submit</button>
                        </div>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default Contact;
