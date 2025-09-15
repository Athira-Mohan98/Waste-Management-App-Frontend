import React, { useEffect, useState } from 'react';
import Header from '../../User/Components/Header';
import Footer from '../../User/Components/Footer';
import { MdDelete } from "react-icons/md";
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { DeleteRequestAPI, getAllPickupsAPI } from '../../Services/allAPIs';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { MdOutlineFeedback } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

function ViewRequests() {
  const [requests, setRequests] = useState([])
  const [page, setPage] = useState(1);
  const limit = 9;

  const navigate = useNavigate();

  const [address, setaddress] = useState("")
  const [date, setdate] = useState("")
  const [wasteType, setwasteType] = useState("")
  const [status, setstatus] = useState("")

  const resetFields = () => {
    setaddress("")
    setdate("")
    setwasteType("")
    setstatus("")
  }

  //pagination
  const handleChange = (event, value) => {
    setPage(value)
  }
const totalPages = Math.ceil(requests.length / limit);
  const Pages = requests.slice((page - 1) * limit, page * limit);


  //get - for getting all requests
  const getAllpickups = async () => {
    try {
      const token = sessionStorage.getItem('token');

      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      const result = await getAllPickupsAPI(reqheaders);
      setRequests(result.data);

    }
    catch (error) {
      console.error("Failed to get all pickup requests:", error);
    }
  }



  //to delete all requests
  const handleDelete = async (id) => {
    try {
      const token = sessionStorage.getItem('token')

      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }

      const result = await DeleteRequestAPI(id, reqheaders)
      if (result.status === 200) {
        toast.success("Pickup deleted successfully")
        getAllpickups()
        resetFields()

      }
    } catch (error) {
      toast.error("Error deleting pickup");
    }
  }
  useEffect(() => {
    getAllpickups();
  }, [])



  return (
    <div>
      <Header />
      <div className='flex justify-end'>
        <Link to={'/feedback'}>
         <button className='rounded border shadow bg-green-300 border-white px-2 py-2 text-white me-3 mt-2' title="send your feedback"><MdOutlineFeedback/></button>
        </Link>
       
      </div>
      <div className="p-6 min-h-screen">
        <h2 className="text-3xl font-bold text-center mb-8 text-green-700">All Pickup Requests</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Pages.map((req) => (
            <div key={req._id} className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition-all border border-green-300">
              <div className='flex justify-end'>
                <button className='text-2xl text-red-500' onClick={() => handleDelete(req._id)}><MdDelete /></button>
              </div>
              <p className="text-gray-600"><span className="font-semibold">Address:</span> {req.address}</p>
              <p className="text-gray-600"><span className="font-semibold">Date:</span> {req.date.slice(0, 10)}</p>
              <p className="text-gray-600"><span className="font-semibold">Waste Type:</span> {req.wasteType}</p>

              <div className="mt-4">
                <span className={`inline-block text-sm font-medium px-3 py-1 rounded-full ${req.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                  {req.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <Stack spacing={2} sx={{
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '20px',
          }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={handleChange}
              color="primary"
            />
          </Stack>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default ViewRequests;
