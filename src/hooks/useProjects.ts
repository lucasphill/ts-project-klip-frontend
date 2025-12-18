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

    // const deleteById = async (fileId: string) => {
    //     try {
    //         const response = (await apiClient.delete<responseModel<boolean>>(`/Files/${fileId}`));
    //         return response.data;
    //     } catch (error) {
    //         throw error;
    //     }
    // }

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

    // const send = async (formData: FormData, onProgress?: (fileName: string, percent: number) => void): Promise<UploadResponse> => {
    //     const files = formData.getAll('files') as File[];
    //     const success: { success: boolean}[] = []
    //     const uploaded: { fileName: string }[] = [];
    //     const error: { }[] = [];
        
    //     for (const file of files){
            
    //         const response = await apiClient.post<responseModel<uploadLinkModel>>('/Files/UploadLink', {
    //                 fileName: file.name,
    //                 contentType: file.type,
    //             },
    //         );

    //         const url = response.data.data.url;
    //         const fileId = response.data.data.id;

    //         const sendResponse = await axios.put(url, file, {
    //             headers: {
    //             'Content-Type': file.type,
    //             },
    //             onUploadProgress: (event: AxiosProgressEvent) => {
    //             if (event.lengthComputable && onProgress) {
    //                     if (event.total !== undefined && event.total > 0) {
    //                     const percent = Math.round((event.loaded / event.total) * 100);
    //                     onProgress(file.name, percent / 100);
    //                     }
    //                 }
    //             },
    //         });

    //         if(sendResponse.status == 200){
    //             const confirmResponse = await apiClient.post<responseModel<string>>(`/Files/${fileId}/ConfirmUpload`)
    //             // console.log(confirmResponse)
    //             if(confirmResponse.status == 200){
    //                 success.push({success: true});
    //                 uploaded.push({ fileName: file.name });
    //             }
    //             success.push({success: false});
    //             uploaded.push({ fileName: file.name });
    //             error.push({ error: confirmResponse });
    //         }

    //     }
    //     return { success, uploaded, error };
    // }

    // return { list, listAll, send, deleteById, downloadById, deleteListById, deleteByIdAny };
    return { list };

}

export default useProjects;