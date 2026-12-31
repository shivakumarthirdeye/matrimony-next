import axiosInstance from "@/lib/axios";

export async function getProfiles(params) {
  const { data } = await axiosInstance.get("/user/search", {
    params,
  });

  return data;
}

export async function getProfileById(id) {
  const { data } = await axiosInstance.get(`/user/access-profile/${id}`);
  return data;
}
