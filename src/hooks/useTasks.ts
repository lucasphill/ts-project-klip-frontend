import apiClient from "../axios/apiClient";
import type { taskModel } from "../types/tasksModel";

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

function useTasks () {

    const list = async () => {
        try {
            const response = (await apiClient.get<taskModel[]>('/api/v1/tasks'));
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

    const deleteById = async (taskId: string) => {
        try {
            const response = (await apiClient.delete(`/api/v1/tasks/${taskId}`));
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

    const add = async (task: {
        title: string;
        due_date?: string;
        custom_metadata?: Record<string, unknown>;
        project_id?: number | string;
    }) => {
        try {
            const response = await apiClient.post<taskModel>('/api/v1/tasks/', task);
            return response.data;
        } catch (error) {
            throw error;
        }
    };

    return { list, add, deleteById };

}

export default useTasks;