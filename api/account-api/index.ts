import axios from '@/api/index' 
import { CommonResponse, AccountType, ReadingRequests } from '@/api/type'
import { routes } from './route'
import { ChangeUserToAdmin } from './type'

export const accountApi = {
    getAllusers: () => axios.get<CommonResponse<AccountType[]>>(routes.allUsers),
    getThisUser: (id: number) => axios.get<CommonResponse<AccountType>>(routes.thisUser + id),
    changeThisUserInfo: (cred: ChangeUserToAdmin, id: number) =>
        axios.put<CommonResponse<AccountType>>(routes.thisUser + id,
            { ...cred }),
    getAllReadingRequests: () => axios.get<CommonResponse<ReadingRequests[]>>(routes.allReadingRequests
    ),
    getAllReaders: () => axios.get<CommonResponse<AccountType[]>>(routes.getAllReaders)
}