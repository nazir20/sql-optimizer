import api from "./axiosConfig";
import type {
    OptimizationRequest,
    OptimizationResponse,
} from "../types/optimizer";

export const optimizeQuery = async (
    request: OptimizationRequest
): Promise<OptimizationResponse> => {
    const response = await api.post<OptimizationResponse>(
        "/optimizer/optimize",
        request
    );

    return response.data;
};
