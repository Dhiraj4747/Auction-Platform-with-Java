import api from "./api";

/**
 * Create a new auction
 */
export const createAuction = async (auctionData) => {
    const response = await api.post("/auction/create", auctionData);
    return response.data;
};

/**
 * Get all auctions
 */
export const getAllAuctions = async () => {
    const response = await api.get("/auction/all");
    return response.data;
};

/**
 * Get auction by ID (for future use)
 */
export const getAuctionById = async (id) => {
    const response = await api.get(`/auction/${id}`);
    return response.data;
};
