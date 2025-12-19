import apiClient from "../axios/apiClient";
import type { projectModel } from "../types/projectsModel";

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

function useProjects () {

    const list = async () => {
        try {
            const response = (await apiClient.get<projectModel[]>('/api/v1/projects'));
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

    const deleteById = async (projectId: string) => {
        try {
            const response = (await apiClient.delete(`/api/v1/projects/${projectId}`));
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

    const add = async (project: {
        name: string;
    }) => {
        try {
            const response = await apiClient.post<projectModel>('/api/v1/projects/', project);
            return response.data;
        } catch (error) {
            throw error;
        }
    };

    // return { list, listAll, send, deleteById, downloadById, deleteListById, deleteByIdAny };
    return { list, add, deleteById };

}

export default useProjects;