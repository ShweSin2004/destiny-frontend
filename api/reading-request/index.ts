import axios from "@/api/index";
import {
  AllReadingRequests,
  CommonResponse,
  MakeReadingRequest,
  ReadingRequests,
  ReadingStatus,
} from "@/api/type";
import { routes } from "./route";

export const readingRequestApi = {
  readingRequest: (creds: MakeReadingRequest) =>
    axios.post<CommonResponse<ReadingRequests>>(routes.resourse, {
      ...creds,
    }),
  getAllReadingRequestFilter: async (status: ReadingStatus | null) => {
    if (!status) {
      return axios.get<CommonResponse<ReadingRequests[]>>(routes.resourse);
    }
    return axios.get<CommonResponse<ReadingRequests[]>>(
      routes.resourse + `?status=${status}`,
    );
  },
  changeStatus: (id: number, status: ReadingStatus) =>
    axios.put(routes.by_id(id), {
      status: status,
    }),
  updateReadingRequest: (id: number, creds: MakeReadingRequest) =>
    axios.patch<CommonResponse<ReadingRequests>>(routes.by_id(id), creds),
};
