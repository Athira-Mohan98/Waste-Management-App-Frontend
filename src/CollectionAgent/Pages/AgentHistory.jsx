import React, { useEffect, useState } from 'react';
import AgentHeader from '../Components/AgentHeader';
import AgentFooter from '../Components/AgentFooter';
import { DeletePickupHistoryAPI, getPickupHistoryAPI } from '../../Services/allAPIs';
import { MdDownloadForOffline } from "react-icons/md";
import { Button } from '@mui/material';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { MdDeleteOutline } from "react-icons/md";
import { ToastContainer, toast } from 'react-toastify';

function AgentHistory() {
  const [requests, setRequests] = useState([])

  //pagination
  const [page, setPage] = useState(1)
  const limit = 4
  const totalPages = Math.ceil(requests.length / limit)
  const currentPickups = requests.slice((page - 1) * limit, page * limit)
  const handleChange = (event, value) => {
    setPage(value);
  };

  const getAllpickupshistory = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      const result = await getPickupHistoryAPI(reqheaders)
      setRequests(result.data);
    } catch (error) {
      res.status(500).json(error)
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = sessionStorage.getItem('token')

      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }

      const result = await DeletePickupHistoryAPI(id, reqheaders)
      if (result.status === 200) {
        toast.success("Pickup history deleted successfully")
        getAllpickupshistory()

      }
    } catch (error) {
      toast.error("Error deleting pickup history");
    }
  }


  useEffect(() => {
    getAllpickupshistory()
  }, []);

  const downloadPDF = async () => {
    const input = document.getElementById("products");
    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('All Completed pickup History.pdf');
  };

  return (
    <div>
      <AgentHeader />

     <div className="px-4 max-w-3xl mx-auto mb-2">
  <div className="text-right mb-1 mt-3">
    <Button variant="contained" color="success" onClick={downloadPDF}>
      <MdDownloadForOffline />
      Download!
    </Button>
  </div>

  <div id="products">
    <h2 className="text-2xl font-bold text-[#15803d] text-center mb-4">
      Completed Pickups
    </h2>
    {requests.length === 0 ? (
      <p className="text-center text-[#6b7280]">No completed pickups yet.</p>
    ) : (
      <div className="flex flex-col gap-4">
        {currentPickups.map(pickup => (
          <div
            key={pickup._id}
            className="bg-white shadow-sm rounded-lg p-4 border border-[#e5e7eb]"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-xl text-[#6b7280]">{pickup.username}</span>
              <span className="text-sm text-[#6b7280]">{pickup.address}</span>
              <span className="text-xs px-2 py-1 rounded-full bg-[#dcfce7] text-[#15803d]">
                {pickup.status}
              </span>
              <span>
                <button
                  className="text-[#dc2626] text-xl"
                  onClick={() => handleDelete(pickup._id)}
                >
                  <MdDeleteOutline />
                </button>
              </span>
            </div>
            <div className="text-lg font-semibold text-[#0a4711]">
              {pickup.wasteType}
            </div>
            <div className="text-sm text-[#4b5563]">
              Waste collected time: {pickup.timeSlot}
            </div>
            <div className="text-sm text-[#072958]">
              Collected Date: {pickup.date}
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
</div>


      {/* Pagination */}
      <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: '30px',
          marginBottom: '10px'
        }}
      >
        <Pagination count={totalPages} page={page} onChange={handleChange} color="primary" />
      </Stack>
       <ToastContainer />
      <AgentFooter />
    </div>
  );
}

export default AgentHistory;
