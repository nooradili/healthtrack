import axios from 'axios'

const client = axios.create({
  baseURL: '/api',
  timeout: 5000
})

// يمكن إضافة interceptors للمصادقة لاحقاً
export default client
