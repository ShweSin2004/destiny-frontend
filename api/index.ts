import axios from "axios";

export const apiKey = "jujh3hj4k5lbkjh6lh3lkh8lknljhbl0"

const instance = axios.create({
    baseURL: 'http://localhost:1234'
})

export default instance;