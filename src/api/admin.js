// api解耦
import service from "../utils/request";

export function login(data) {
  return service.post('user/login',data)
}

export  function categoryTree() {
  return service.get('/knowledge/category/tree')
}

export function articlePage(params) {
  return service.get('/knowledge/article/page', { params })
}

export function uploadFile(file, businessInfo) {
  // formData对象用于构建要发送的表单数据，适合文件上传,相当于一个盒子
  const formData = new FormData();
  formData.append('file', file);
  formData.append('businessType', 'ARTICLE');
  formData.append('businessId', businessInfo.businessId);
  formData.append('businessField', 'cover');

  return service.post('/file/upload', formData,{
    headers:{
      'Content-Type': 'multipart/form-data'
    }
    // 的作用是告诉服务器："我发过来的数据是用 multipart/form-data格式编码的"，这样服务器才能正确解析。 multipart/form-data 是文件上传的标准格式。普通的 JSON 请求用的是 application/json，但文件是二进制数据，JSON装不了二进制，所以要用 multipart/form-data 把文件和普通字段混合在一起发送
  });
}

export function createArticle(data) {
  return service.post('/knowledge/article', data)
}

export function getArticleDetail(id) {
  return service.get(`/knowledge/article/${id}`)
}

// get是查询数据
export function getConsultationPage(params) {
  return service.get('/psychological-chat/sessions',  { params })
}

export function  getSessionDetail(sessionId) {
   return service.get(`/psychological-chat/sessions/${sessionId}/messages`)
}

export function updateArticle(id,data) {
  return service.put(`/knowledge/article/${id}`, data)
}

export function changeArticleStatus(id,data) {
  return service.put(`/knowledge/article/${id}/status`, data)
}

export function deleteArticle(id) {
  return service.delete(`/knowledge/article/${id}`)
}


export function getAnalyticsOverview() {
  return service.get(`/data-analytics/overview`)
}

export function logout() {
  return service.post('/user/logout')
}