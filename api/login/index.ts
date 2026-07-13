import axios, {CommonResponse, AccountType} from "@/api";
import { routes } from "./route";
import {LoginPayload} from "./type"
import { apiKey } from "@/api";

export const authAPI = {
    login : (creds: LoginPayload) => axios.post<CommonResponse<AccountType>>(routes.resourse,
        {...creds},
        { headers: {
            apiKey: apiKey
        }})
}