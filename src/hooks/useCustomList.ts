import apiClient from "../axios/apiClient";
import type { customListModel } from "../types/customListModel";

// interface UploadResponse {
//     success: { success: boolean }[];
//     uploaded: { fileName: string }[];
//     error?: { }[];
// }

// interface DeleteResponse {
//     success: { success: boolean }[];
//     deleted: { fileId: string }[];
//     error?: { }[];
// }

function useCustomList () {

    const list = async () => {
        try {
            const response = (await apiClient.get<customListModel[]>('/api/v1/customList'));
            return response.data;
        } catch (error) {
            throw error;
        }
    }

    // const listAll = async () => {
    //     try {
    //         const response = (await apiClient.get<responseModel<fileModel[]>>('/Files/List/All'));
    //         return response.data;
    //     } catch (error) {
    //         throw error;
    //     }
    // }

    const deleteById = async (customListId: string) => {
        try {
            const response = (await apiClient.delete(`/api/v1/customList/${customListId}`));
            return response.data;
        } catch (error) {
            throw error;
        }
    }

    //     const deleteByIdAny = async (fileId: string) => {
    //     try {
    //         const response = (await apiClient.delete<responseModel<boolean>>(`/Files/AnyFileDelete/${fileId}`));
    //         return response.data;
    //     } catch (error) {
    //         throw error;
    //     }
    // }

    // const deleteListById = async (filesList: fileModelWithSelection[]): Promise<DeleteResponse> => {
    //     const success: { success: boolean }[] = []
    //     const deleted: { fileId: string }[] = [];
    //     const error: { }[] = [];
        
    //     const selectedIds = filesList.filter(f => f.selected).map(f => f.id);
    //     for (const fileId of selectedIds){
    //         const response = (await apiClient.delete<responseModel<boolean>>(`/Files/${fileId}`));
            
    //         if(response.status == 200){
    //             success.push({ success: true });
    //             deleted.push({ fileId: fileId });
    //         }
    //         else{
    //             success.push({ success: false });
    //             error.push({ error: response });
    //         }
    //     }

    //     return { success, deleted, error };
    // }

    // const downloadById = async (fileId: string) => {
    //     try {
    //         const response = (await apiClient.get<responseModel<string>>(`/Files/${fileId}/download`));
    //         return response.data;
    //     } catch (error) {
    //         throw error;
    //     }
    // }

    const add = async (customList: {
        title: string;
        options_json?: Record<string, unknown>;
    }) => {
        try {
            const payload = { title: customList.title, options_json: customList.options_json ?? {} };
            const response = await apiClient.post<customListModel>('/api/v1/customList/', payload);
            return response.data;
        } catch (error) {
            throw error;
        }
    };

    // return { list, listAll, send, deleteById, downloadById, deleteListById, deleteByIdAny };
    return { list, add, deleteById };

}

export default useCustomList;