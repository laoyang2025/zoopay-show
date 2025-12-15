import Axios from 'axios'

// 创建一个 Axios 实例
const service = (baseURL)  => Axios.create({
  baseURL: baseURL,
  headers: {'X-Custom-Header': 'foobar'}
});

export default service;