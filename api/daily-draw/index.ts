import axios from '@/api/index' 
import { CommonResponse } from "@/api/type";
import { routes } from "./route";
import { Card } from "./type";

export const dailyDrawApi = {
    dailydraw : () => axios.get<CommonResponse<Card>>(routes.resourse)
}