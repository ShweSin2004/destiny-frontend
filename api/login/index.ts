import axios from '@/api/index' 
import {CommonResponse, AccountType} from "@/api/type";
import { routes } from "./route";
import {LoginPayload} from "./type"

export const loginApi = {
    login : (creds: LoginPayload) => axios.post<CommonResponse<AccountType>>(routes.resourse,
        {...creds})
}