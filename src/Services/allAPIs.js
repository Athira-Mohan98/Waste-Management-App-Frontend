import { commonAPI } from "./CommonApi";
import { serverURL } from "./ServerUrl";

export const registerAPI = (reqBody)=>{
    return commonAPI('POST',`${serverURL}/api/register`,reqBody,{})
}
export const LoginAPI = (reqBody)=>{
    return commonAPI('POST',`${serverURL}/api/login`,reqBody,{})
}

export const GoogleLoginAPI = (reqBody)=>{
    return commonAPI('POST',`${serverURL}/api/google-login`,reqBody,{})
}

//to schedule pickup
export const PickupAPI = (reqBody,reqHeader)=>{
   return commonAPI('POST', `${serverURL}/api/schedulePickup`, reqBody, reqHeader)

}

//to contact admin
export const ContactAPI = (reqBody,reqHeader)=>{
   return commonAPI('POST', `${serverURL}/api/contact`, reqBody, reqHeader)

}
//to view all pickups request for user
export const getAllPickupsAPI = (reqHeader)=>{
   return commonAPI('GET', `${serverURL}/api/allpickups`,null,reqHeader)

}

//to manage store
export const AllPurchaseAPI = (reqBody,reqHeader)=>{
   return commonAPI('POST', `${serverURL}/api/store`,reqBody,reqHeader)

}

//to update user profile
export const UpdateProfileAPI = (reqBody,reqHeader)=>{
   return commonAPI('PUT', `${serverURL}/api/user/update`,reqBody,reqHeader)

}

//to get user details

export const getUserDetailsAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/user/details`,"",reqHeader);
};

//to delete request

export const DeleteRequestAPI = (id,reqHeader)=>{
   return commonAPI('DELETE', `${serverURL}/api/delete/${id}`,"",reqHeader)

}

//to view myorders
export const getAllmyOrdersAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/allorders`, null, reqHeader)
}

export const getUserReplyAPI = (reqHeader) => {
  return commonAPI("GET", `${serverURL}/api/replies`, "", reqHeader);
}


export const DeleteMessageRequestAPI = (id,reqHeader)=>{
   return commonAPI('DELETE', `${serverURL}/api/deletemessage/${id}`,"",reqHeader)

}

 export const makePaymentAPI = (reqBody,reqHeader) => {
    return commonAPI('PUT', `${serverURL}/api/makepayment`,reqBody,reqHeader)}

    export const SubmitScheduleFeedbackAPI = (reqbody, headers) => {
  return commonAPI('POST', `${serverURL}/api/schedule-feedback`, reqbody, headers)
}

//------------------------Admin Part-------------------------

//to get requests from user
export const GetPendingsAPI = (reqHeader)=>{
   return commonAPI('GET',`${serverURL}/api/pending-pickups`,"",reqHeader)
}

//to approve the pending pickups
export const AdminApprovalpickupsAPI = (id,reqBody,reqHeader)=>{
   return commonAPI('PUT',`${serverURL}/api/admin-approval/${id}`,reqBody,reqHeader)
}

//to get suggestion in admin part

export const GetSuggestionsAPI = (reqHeader)=>{
   return commonAPI('GET',`${serverURL}/api/pending-suggestions`,"",reqHeader)
}
export const GetIssuesAPI = (reqHeader)=>{
   return commonAPI('GET',`${serverURL}/api/pending-issues`,"",reqHeader)
}

export const GetAgentIssuesAPI = (reqHeader)=>{
   return commonAPI('GET',`${serverURL}/api/pending-agentissues`,"",reqHeader)
}
//to get agents in adminpage

export const GetAgentApplicationAPI = (reqHeader)=>{
   return commonAPI('GET',`${serverURL}/api/pending-agents`,"",reqHeader)
}

//to approve the agents

 export const adminApprovedAgentAPI = (reqBody,reqHeader) => {
    return commonAPI('PUT', `${serverURL}/api/admin-approvedagent`,reqBody,reqHeader)}

     export const adminRejectAgentAPI  = (reqBody,reqHeader) => {
    return commonAPI('DELETE', `${serverURL}/api/admin-rejectagent`,reqBody,reqHeader)}

    //to get active agents in table
    export const getActiveAgentsAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/admin-activeagents`, "", reqHeader)}

//to delete agent
  export const DeleteAgentRequestAPI = (id,reqHeader)=>{
   return commonAPI('DELETE', `${serverURL}/api/deleteagent/${id}`,"",reqHeader)

}

 export const adminEditAgentAPI = (reqBody,reqHeader) => {
    return commonAPI('PUT', `${serverURL}/api/admin-editagent`,reqBody,reqHeader)}

    //to send response to the user

    export const sendReplyAPI = (reqBody,reqHeader)=>{
   return commonAPI('POST', `${serverURL}/api/sendReply`,reqBody,reqHeader)
}
export const UpdateAdminProfileAPI = (reqBody,reqHeader)=>{
   return commonAPI('PUT', `${serverURL}/api/admin/update`,reqBody,reqHeader)

}

export const getAdminDetailsAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/admin/details`,"",reqHeader);
};

//----------------------Agent---------------------------------------

export const GetAgentPendingPickupsAPI = (reqHeader)=>{
   return commonAPI('GET',`${serverURL}/api/pending-agentpickups`,"",reqHeader)
}

export const GetAgentPendingTodayPickupsAPI = (reqHeader)=>{
   return commonAPI('GET',`${serverURL}/api/pending-agentTodayPickups`,"",reqHeader)
}

 export const AgentApprovePickupAPI = (id,reqHeader) => {
    return commonAPI('PUT', `${serverURL}/api/Pickup-approval/${id}`,"",reqHeader)}

export const UpdateAgentProfileAPI = (reqBody,reqHeader)=>{
   return commonAPI('PUT', `${serverURL}/api/agent/update`,reqBody,reqHeader)

}

export const getAgentDetailsAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/agent/details`,"",reqHeader);
};
    
export const getPickupHistoryAPI = (reqHeader) => {
  return commonAPI('GET', `${serverURL}/api/agent/pickuphistory`,"",reqHeader);
};
    
export const SubmitAgentIssueAPI = (reqBody, reqHeader) => {
  return commonAPI('POST', `${serverURL}/api/agentissues`, reqBody, reqHeader);
};
export const getAgentReplyAPI = (reqHeader) => {
  return commonAPI("GET", `${serverURL}/api/agent-replies`, "", reqHeader);
}


export const DeleteAgentMessageAPI = (id,reqHeader)=>{
   return commonAPI('DELETE', `${serverURL}/api/agent-deletemessage/${id}`,"",reqHeader)

}

export const DeletePickupHistoryAPI = (id,reqHeader)=>{
   return commonAPI('DELETE', `${serverURL}/api/agent-pickuphistory/${id}`,"",reqHeader)

}