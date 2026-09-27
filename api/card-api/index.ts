import axios from "@/api/index";
import { routes } from "./route";

export const cardApi = {
  deleteCard: (id: number) => axios.delete(routes.by_id(id)),
};
