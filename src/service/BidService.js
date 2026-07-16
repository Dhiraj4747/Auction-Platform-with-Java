import api from "./api";

export const placeBid= async (bidData) => {
    const response = await api.post("/bid/place",bidData);
    return response.data;
}