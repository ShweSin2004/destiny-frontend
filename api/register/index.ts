import axios from '@/api/index' 
import {CommonResponse, AccountType} from "@/api/type";
import { routes } from "./route";
import {RegisterPayload} from "./type"

export const registerApi = {
    register : (creds: RegisterPayload) => axios.post<CommonResponse<AccountType>>(routes.resourse,
        {...creds})
}