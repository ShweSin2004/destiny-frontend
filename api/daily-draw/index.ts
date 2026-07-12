import axios, { CommonResponse } from "@/api";
import { routes } from "./route";
import { apiKey } from "@/api";
import { token } from '@/components/LoginOrRegister';

export const services = {
    dailydraw : () => axios.get<CommonResponse>(routes.resourse,
            { headers: {
                apiKey : apiKey,
                Authorization: `Bearer ${token}`
        }})
}