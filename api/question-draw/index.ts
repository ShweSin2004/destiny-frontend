import axios from '@/api/index'
import {CommonResponse} from "@/api/type";
import { routes } from "./route";
import { Card } from "../daily-draw/type";
import {QuestionDrawRequest} from '@/api/question-draw/type'

export const questionDrawApi = {
    questionDraw : (creds: QuestionDrawRequest) => axios.post<CommonResponse<Card[]>>(routes.resourse,
        {...creds})
}