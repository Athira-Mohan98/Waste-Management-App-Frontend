import React, { useState } from 'react';
import Header from '../../User/Components/Header';
import Footer from '../../User/Components/Footer';
import { SubmitScheduleFeedbackAPI } from '../../Services/allAPIs';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import HoverRating from './HoverRating';
import { IoMdClose } from "react-icons/io";
import Swal from 'sweetalert2';



function Feedback() {
    const [ratings, setRatings] = useState(0)
    const [comment, setComment] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async () => {
        const token = sessionStorage.getItem('token');
        const reqheaders = {
            headers: {
                Authorization: `Bearer ${token}`
            }
        };
        const reqBody = { ratings, comment };

        try {
            const result = await SubmitScheduleFeedbackAPI(reqBody, reqheaders);
            if (result.status === 200) {
                Swal.fire({
                    title: "Thank you for submitting the feedback!",
                    icon: "success",
                    draggable: true
                });
                navigate('/');

            }
        } catch (error) {
            toast.error("Failed to submit feedback");
        }
    };

    return (
        <div>
            <Header />
            <div className='flex justify-end bg-green-50 text-2xl py-3 text-green-700 font-bold'>
                <Link to={'/'}>
                    <button><IoMdClose /></button>
                </Link>

            </div>
            <div className="min-h-screen bg-green-50 px-4 py-8 flex flex-col items-center">



                <h2 className="text-2xl font-bold text-green-700 mb-4">Thank You for your Time!</h2>
                <p className="text-gray-700 mb-6">We’d love to hear how the experience felt for you.</p>

                <HoverRating value={ratings} onChange={(val) => setRatings(val)} />

                <textarea placeholder="Leave your thoughts here..." value={comment} onChange={(e) => setComment(e.target.value)}
                    className="w-full max-w-md p-2 mt-4 border rounded bg-white" />

                <button onClick={handleSubmit} className="mt-4 px-6 py-2 bg-green-700 text-white rounded shadow hover:bg-green-900">
                    Submit Feedback
                </button>
            </div>
            <ToastContainer />
            <Footer />

        </div>
    );
}

export default Feedback;
