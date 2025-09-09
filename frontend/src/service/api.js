import axioscontext from "./axioscontext";
const getOffre= () =>{
    return axioscontext.get(`/offre`)
}
const getCategory= () =>{
    return axioscontext.get(`/category`)
}
const getoffrebyID= (id) =>{
    return axioscontext.get(`/offre/${id}`)
}
const Login = (data)=>{
    return axioscontext.post('/auth/signin',data)
}
const register = (data)=>{
    return axioscontext.post('/condidat',data)
}
const forget = (data) => {
    return axioscontext.post('/auth/forget-password', data)
}
const reset = (token , newPassword) =>{
    return axioscontext.post(`/auth/reset/${token}`, newPassword)
}
const getoffrebyid =(id) => {
    return axioscontext.get(`/category/${id}`)
}
const createcandidature =(data) => {
    return axioscontext.post(`/condidature`,data)
}
const getCandidatureByCandidatId=(id)=>{
  return axioscontext.get(`/condidature/condidat/${id}`)
}
const deleteCandidateur=(id)=>{
  return axioscontext.delete(`/condidature/${id}`)
}
const getinterviewByCandidatId=(id)=>{
  return axioscontext.get(`/interviewevent/condidat-interview/${id}`)
}
const getcondidatbyID= (id) =>{
    return axioscontext.get(`/condidat/${id}`)
}
const createSKILL= (data) =>{
    return axioscontext.post(`/skill`,data)
}
const updateSKILL= (id , data) =>{
    return axioscontext.patch(`/skill/${id}`,data)
}
const deleteSKILL= (id ) =>{
    return axioscontext.delete(`/skill/${id}`)
}

const getCertification=()=>{
  return axioscontext.get(`/certification`)
}
const addCertification=(data)=>{
    return axioscontext.post('/certification',data)
}
const updateCertification = (id, data) => {
  return axioscontext.patch(`/certification/${id}`, data);
}
const deleteCertification=(id)=>
{
    return axioscontext.delete(`/certification/${id}`)
}
const createExperience= (data) =>{
    return axioscontext.post(`/experience`,data)
}
const updateEXPERIENCE = (id, data) => {
  return axioscontext.patch(`/experience/${id}`, data);
}
const deleteEXperience=(id)=>
{
    return axioscontext.delete(`/experience/${id}`)
}
const createEDUCATION= (data) =>{
    return axioscontext.post(`/education`,data)
}
const updateEDUCATION = (id, data) => {
  return axioscontext.patch(`/education/${id}`, data);
}
const deleteEDUCATION=(id)=>
{
    return axioscontext.delete(`/education/${id}`)
}
export default{getOffre , getCategory , getoffrebyID , Login , register , forget , reset , getoffrebyid ,createcandidature  , getCandidatureByCandidatId,deleteCandidateur,getinterviewByCandidatId,getcondidatbyID,createSKILL,updateSKILL,deleteSKILL,getCertification,addCertification,updateCertification,deleteCertification,createExperience,updateEXPERIENCE,deleteEXperience,createEDUCATION,updateEDUCATION,deleteEDUCATION}
