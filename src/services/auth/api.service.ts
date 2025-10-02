// services/auth/api.service.ts
"use server";
import { satellite } from "@/config/api.config";
import { APIBaseResponse } from "@/interfaces/api.interface";
import {
  IAdmin,
  ICreateAdminRequest,
  ILoginRequest,
  ILoginResponse,
  IToggleAdminStatusRequest,
  IToggleAdminStatusResponse,
  IUpdateAdminRequest,
} from "@/interfaces/auth.interface";
import { setToken } from "@/utils/cookie.util";
import { errorMessage } from "@/utils/error.util";
import { cookies } from "next/headers";
import { redirect, RedirectType } from "next/navigation";

const API_BASE_PATH = "/api/v1/auth";

// FIX 1: Remove 'await' from cookies()
export const tokenInterceptor = async( error:any): Promise<any> => {
    const cookie = cookies();
    
    if (error?.response?.status === 401) {
        (await cookie).delete('token');
        redirect('/login'); 
    }

    throw error;
}

export const apiPostLogin = async (body: ILoginRequest) => {
  try {
    // FIX 2: Remove 'await' from cookies()
    const cookie = cookies();
    (await cookie).delete("token");

    const res = await satellite.post<APIBaseResponse<ILoginResponse>>(
      `${API_BASE_PATH}/login`,
      body
    );

    if (res.data.status === true && res.data.data?.token) {
      await setToken(res.data.data.token);
      delete res.data.data.token;
    }

    return res.data;
  } catch (error) {
    return errorMessage(error);
  }
};

export const apiGetAllAdmins = async () => {
  try {
    const res = await satellite.get<APIBaseResponse<IAdmin[]>>(
      `${API_BASE_PATH}/`
    );
    return res.data;
  } catch (error) {
    return errorMessage(error);
  }
};

export const apiGetAdminById = async (id: number) => {
  try {
    const res = await satellite.get<APIBaseResponse<IAdmin>>(
      `${API_BASE_PATH}/${id}`
    );
    return res.data;
  } catch (error) {
    return errorMessage(error);
  }
};

export const apiCreateAdmin = async (data: ICreateAdminRequest) => {
  try {
    const res = await satellite.post<APIBaseResponse<IAdmin>>(
      `${API_BASE_PATH}/create`,
      data
    );
    return res.data;
  } catch (error) {
    return errorMessage(error);
  }
};

export const apiUpdateAdmin = async (data: IUpdateAdminRequest) => {
  try {
    const id = data.id;
    delete data.id;
    const res = await satellite.put<APIBaseResponse<IAdmin>>(
      `${API_BASE_PATH}/${id}`,
      data
    );
    return res.data;
  } catch (error) {
    return errorMessage(error);
  }
};

export const apiDeleteAdmin = async (id: number) => {
  try {
    const res = await satellite.delete<APIBaseResponse<{ success: boolean }>>(
      `${API_BASE_PATH}/${id}`
    );
    return res.data;
  } catch (error) {
    return errorMessage(error);
  }
};

export const apiToggleAdminStatus = async (data: IToggleAdminStatusRequest) => {
  try {
    const res = await satellite.patch<
      APIBaseResponse<IToggleAdminStatusResponse>
    >(`${API_BASE_PATH}/${data.id}/toggle-status`);
    return res.data;
  } catch (error) {
    return errorMessage(error);
  }
};