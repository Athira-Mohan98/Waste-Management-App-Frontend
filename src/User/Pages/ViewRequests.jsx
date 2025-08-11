import React, { useEffect, useState } from 'react';
import Header from '../../User/Components/Header';
import Footer from '../../User/Components/Footer';
import { MdDelete } from "react-icons/md";
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { DeleteRequestAPI, getAllPickupsAPI } from '../../Services/allAPIs';
import { toast } from 'react-toastify';


function ViewRequests() {
  const [requests, setRequests] = useState([])
  const [page, setPage] = useState(1);
  const limit = 9;

  const [address, setaddress] = useState("")
  const [date, setdate] = useState("")
  const [wasteType, setwasteType] = useState("")
  const [status, setstatus] = useState("")

  const handleChange = (event, value) => {
    setPage(value)
  }

  const totalPages = Math.ceil(requests.length / limit);
  const Pages = requests.slice((page - 1) * limit, page * limit);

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

  useEffect(() => {
    getAllpickups();
  }, [])


  const handleDelete = async (id) => {
    try {
      const token = sessionStorage.getItem('token');

      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      const result = await DeleteRequestAPI(id, reqheaders);
      if (result.status === 200) {
        toast.success("Pickup deleted successfully");

        // Reset fields
        setaddress("");
        setdate("");
        setwasteType("");
        setstatus("");
      }
    } catch (error) {
      toast.error("Error deleting pickup");
    }
  }



  return (
    <div>
      <Header />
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
                <span className={`inline-block text-sm font-medium px-3 py-1 rounded-full ${req.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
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
