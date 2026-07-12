import axios, {CommonResponse, AccountType} from '@/api'
import {routes} from '@/api/register/route'
import { apiKey } from '@/api'

export const registerApi = {
    register : (creds: RegisterRequest) => axios.post<CommonResponse<AccountType>>(routes.resourse, 
        {...creds},
        { headers: {
            apiKey: apiKey
        }})
}