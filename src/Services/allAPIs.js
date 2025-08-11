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

//to delete request

export const DeleteRequestAPI = (id,reqHeader)=>{
   return commonAPI('DELETE', `${serverURL}/api/delete/${id}`,"",reqHeader)

}



//------------------------Admin Part-------------------------

//to get requests from user
export const GetPendingsAPI = (reqHeader)=>{
   return commonAPI('GET',`${serverURL}/api/pending-pickups`,"",reqHeader)
}

//to get 