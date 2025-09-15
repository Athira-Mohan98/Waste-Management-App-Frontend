import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from '@mui/material';
import AdminHeader from '../Components/AdminHeader'
import AdminFooter from '../Components/AdminFooter';
import { GetAgentIssuesAPI, GetIssuesAPI, GetSuggestionsAPI, sendReplyAPI } from '../../Services/allAPIs';
import Modal from '@mui/material/Modal';
import { ToastContainer, toast } from 'react-toastify';


function AdminRequests() {

  const [token, setToken] = useState("")
  const [Suggestion, setSuggestion] = useState([]);
  const [issues, setIssues] = useState([]);
  const [agentissues, setagentissues] = useState([])

  //for sending reply

  const [openReplyModal, setOpenReplyModal] = useState(false)
  const [currentreply, setCurrentreply] = useState(null)
  const [responseText, setResponseText] = useState("")

  const getsuggestions = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      const result = await GetSuggestionsAPI(reqheaders)
      console.log(result);
      if (result.status === 200) {
        setSuggestion(result.data)
      }
    } catch (error) {
      console.error(error)
    }
  }

  const getissues = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      const result = await GetIssuesAPI(reqheaders)
      console.log(result);
      if (result.status === 200) {
        setIssues(result.data)
      }
    } catch (error) {
      console.error(error)
    }
  }

  const getagentissues = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const reqheaders = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      const result = await GetAgentIssuesAPI(reqheaders)
      console.log(result);
      if (result.status === 200) {
        setagentissues(result.data)
      }
    } catch (error) {
      console.error(error)
    }
  }



  const handleReply = (data) => {
    setCurrentreply(data);
    setResponseText("");
    setOpenReplyModal(true);
  };

  const sendResponse = async () => {
    try {
      const token = sessionStorage.getItem("token");
      const reqheaders = { headers: { Authorization: `Bearer ${token}` } }

      const result = await sendReplyAPI({ email: currentreply.email, response: responseText }, reqheaders)

      if (result.status === 200) {
        toast.success("Response sent successfully!")
        setOpenReplyModal(false)
        getsuggestions()
        getissues()
      } else {
        toast.error("Unable to send a reply at this time")
      }
    } catch (error) {
      toast.error("Something went wrong")
    }
  };

  useEffect(() => {
    getsuggestions()
    getissues()
    getagentissues()
  }, [])
  return (
    <div>
      <AdminHeader />

      <div style={{ padding: 20 }}>
        <Typography variant="h5" gutterBottom className='text-blue-600 text-center'>User Suggestions</Typography>
        <TableContainer component={Paper} sx={{ maxWidth: 1000, margin: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow className='border border-stone-300 bg-stone-100 shadow'>
                <TableCell>No.</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Suggestion</TableCell>
                <TableCell>Email id</TableCell>
                <TableCell>Send a response</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Suggestion.map((item, index) => (
                <TableRow key={item.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.message}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell><button className='bg-green-300 px-3 rounded shadow py-2' onClick={() => handleReply({ name: item.name, email: item.email, message: item.message })}>Reply</button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Typography variant="h5" gutterBottom className='text-red-600 text-center pt-4'>User Issues</Typography>
        <TableContainer component={Paper} sx={{ maxWidth: 1000, margin: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow className='border border-stone-300 bg-stone-100 shadow'>
                <TableCell>No.</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Issue</TableCell>
                <TableCell>Email id</TableCell>
                <TableCell>Send a Response</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {issues.map((item, index) => (
                <TableRow key={item.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.message}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell><button className='bg-green-300 px-3 rounded shadow py-2' onClick={() => handleReply({ name: item.name, email: item.email, message: item.message })}>Reply</button></TableCell>

                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Typography variant="h5" gutterBottom className='text-red-600 text-center pt-4'>Agent Issues</Typography>
        <TableContainer component={Paper} sx={{ maxWidth: 1000, margin: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow className='border border-stone-300 bg-stone-100 shadow'>
                <TableCell>No.</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Issue</TableCell>
                <TableCell>Email id</TableCell>
                <TableCell>Send a Response</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {agentissues.map((item, index) => (
                <TableRow key={item.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.message}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>
                    <button
                      className='bg-green-300 px-3 rounded shadow py-2'
                      onClick={() => handleReply({ name: item.name, email: item.email, message: item.message })}
                    >
                      Reply
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Modal open={openReplyModal} onClose={() => setOpenReplyModal(false)}>
          <div className="p-6 bg-white rounded shadow mx-auto my-20 max-w-md">
            <h2 className="font-bold mb-4">Reply to {currentreply?.name}</h2>
            <textarea value={responseText} onChange={(e) => setResponseText(e.target.value)} placeholder="Type your response here..."
              className="w-full border p-2 mb-4" />
            <button onClick={sendResponse} className="bg-green-600 text-white px-4 py-2 rounded">
              Send
            </button>
          </div>
        </Modal>
        <ToastContainer />
        <AdminFooter />
      </div>
    </div>
  );
}

export default AdminRequests;
