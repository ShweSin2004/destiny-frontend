import axios, { CommonResponse } from "@/api";
import { routes } from "./route";
import { apiKey } from "@/api";
import { Card } from "./type";

const token = localStorage.getItem("access-token")

export const services = {
    dailydraw : () => axios.get<CommonResponse<Card>>(routes.resourse,
            { headers: {
                apiKey : apiKey,
                Authorization: `Bearer ${token}`
        }})
}