import React, { useState } from 'react';
import AgentFooter from '../Components/AgentFooter';
import AgentHeader from '../Components/AgentHeader';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { AgentApprovePickupAPI, GetAgentPendingTodayPickupsAPI, SubmitAgentIssueAPI } from '../../Services/allAPIs';
import { useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';


function AgentPickups() {

  const [requests, setRequests] = useState([])
  //pagination
  const [page, setPage] = useState(1);
  const limit = 4;
  const totalPages = Math.ceil(requests.length / limit);
  const currentPickups = requests.slice((page - 1) * limit, page * limit);
  const handleChange = (event, value) => {
    setPage(value);
  };
  const [issueReportedIds, setIssueReportedIds] = useState([])

  //modal
  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
  };
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  //for reporting issue
  const [email, setEmail] = useState("");
  const [responseText, setResponseText] = useState("");

  //get pendings
  const getPendingAgentTodayPickups = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      const result = await GetAgentPendingTodayPickupsAPI(reqheaders);
      if (result.status === 200) setRequests(result.data);
    } catch (error) {
      toast.error("Failed to get pending pickups");
    }
  };

  const handleapproval = async (id) => {
    try {
      const token = sessionStorage.getItem('token');
      const reqheaders = { headers: { Authorization: `Bearer ${token}` } }
      const result = await AgentApprovePickupAPI(id, reqheaders);

      if (result.status === 200) {
        toast.success("Pickup marked as completed!");
        getPendingAgentTodayPickups()
      }
    } catch (error) {
      toast.error("Failed to mark as completed for pickup");
    }
  };

  const handlesubmitIssue = async () => {
    try {
      const token = sessionStorage.getItem("token");
      const reqheaders = { headers: { Authorization: `Bearer ${token}` } };

      const reqbody = {
        name: "Agent",
        email,
        phone: "n/a",
        city: "n/a",
        subject: "Report an Issue",
        message: responseText,
        status: "Pending",

      };

      const result = await SubmitAgentIssueAPI(reqbody, reqheaders);

      if (result.status == 200) {
        toast.success("Issue reported successfully!");
        handleClose();
        setEmail("");
        setResponseText("");
      } else {
        toast.error("Failed to report issue");
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };



  const handleReportIssue = (id) => {
    setIssueReportedIds(existingIssues => [...existingIssues, id]);
    handleOpen()
  };

  const handleRemoveIssue = (id) => {
    setIssueReportedIds(existingIssues => existingIssues.filter(item => item !== id));
  };

  useEffect(() => {
    getPendingAgentTodayPickups()

  }, []);

  return (
    <div>
      <AgentHeader />
      <div className="p-4 bg-gray-100 min-h-screen">
        <h2 className="text-2xl font-bold text-green-700 mb-4 text-center">Today Pickups</h2>



        <div className="space-y-4 max-w-5xl mx-auto">
          {currentPickups.length > 0 ? currentPickups.map((pickup, index) => (
            <div
              key={index}
              className={`bg-white p-4 rounded-xl shadow ${issueReportedIds.includes(pickup._id) ? 'opacity-50 cursor-not-allowed' : ''
                }`}
            >
              <div className="flex justify-between items-center mb-2 text-gray-700">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{pickup.username} - {pickup.address}</h3>
                  <h3 className="text-lg text-gray-600 mt-1">Time: {pickup.timeSlot}</h3>
                  <h3 className="text-lg text-gray-600 mt-1">Pickup date: {pickup.date}</h3>
                </div>
                <span
                  className={`text-sm font-medium px-2 py-1 rounded 
      ${pickup.status === 'completed'
                      ? 'bg-blue-100 text-blue-700'
                      : pickup.status === 'Pending'
                        ? 'bg-orange-100 text-orange-600'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                >
                  {pickup.status}
                </span>
              </div>
              <p className="text-sm text-gray-600">
                Waste Type: <strong>{pickup.wasteType}</strong>
              </p>
              <div className="mt-3 flex gap-2">
                {!issueReportedIds.includes(pickup._id) ? (
                  <>
                    <button
                      className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                      onClick={() => handleapproval(pickup._id)}
                    >
                      Mark as Completed
                    </button>
                    <button
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      onClick={() => handleReportIssue(pickup._id)}
                    >
                      Report Issue
                    </button>
                  </>
                ) : (
                  <button
                    className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
                    onClick={() => handleRemoveIssue(pickup._id)}
                  >
                    Remove Issue
                  </button>
                )}
              </div>
            </div>
          )) : "No Pickups Assigned Yet"}
        </div>

        {/* Pagination */}
        <Stack
          direction="row"
          spacing={2}
          sx={{
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '30px',
          }}
        >
          <Pagination count={totalPages} page={page} onChange={handleChange} color="primary" />
        </Stack>
      </div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2" className="mb-2">
            Report an Issue
          </Typography>
          <input type="email" className="w-full border border-gray-300 rounded p-2 mb-2" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <textarea className="w-full border border-gray-300 rounded p-2 mb-4" rows="4" placeholder="Describe the issue..." value={responseText} onChange={(e) => setResponseText(e.target.value)} />
          <div className="flex justify-end gap-2">
            <button className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500" onClick={handleClose}> Cancel</button>
            <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600" onClick={handlesubmitIssue}>
              Submit
            </button>
          </div>
        </Box>
      </Modal>
      <AgentFooter />
      <ToastContainer />
    </div>
  );
}

export default AgentPickups;
