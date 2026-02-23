import axios from "axios";



const accessToken = 'eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoiYWRtaW4iLCJzdWIiOiJ1c2VyMUBnbWFpbC5jb20iLCJpYXQiOjE3NDI1Mzg0MDcsImV4cCI6MTc0MjU3NDQwN30.cUfwpN2FRyVaBf9C3rYffE24Ki5trKwYAq3zMsk_Juo'

const BASE_URL = "http://localhost:8080"

export const defaultImg = "https://www.shutterstock.com/image-vector/male-doctor-smiling-happy-face-600nw-2481032615.jpg"

export const myAxios = axios.create({
    baseURL: BASE_URL
})

export const myAuthAxios = axios.create({
    baseURL: BASE_URL,
    headers: {
        Authorization: `Bearer ${accessToken}`
    }
})