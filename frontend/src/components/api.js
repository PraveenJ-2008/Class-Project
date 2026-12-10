import axios from "axios"
const API = axios.create({
    //baseURL : "https://class-project-1plf.vercel.app"
      baseURL: "http://localhost:5001"
})
export default API