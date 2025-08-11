import axios from 'axios'

export const commonAPI = async (httpRequest,url,reqBody,reqHeader)=>{
    const config ={
        method:httpRequest,
        url,
        data:reqBody,
        headers: reqHeader.headers
    }
    return await axios(config).then((res)=>{
        return res
    }).catch ((err)=>{
        return err
    })
}