import axios, { CommonResponse } from "@/api";
import { routes } from "./route";
import {LoginPayload} from "./type"
import { apiKey } from "@/api";

export const authAPI = {
    login : (creds: LoginPayload) => axios.post<CommonResponse>(routes.resourse,
        {...creds},
        { headers: {
            apiKey: apiKey
        }})
}