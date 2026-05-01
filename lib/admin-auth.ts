import { loginRequest } from "./type/admin";

export default async function loginAdmin(loginData: loginRequest) {
  const res = await fetch("/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },

    credentials: "include",

    body: JSON.stringify(loginData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.message || "Failed to login");
  }

  return data;
}


export async function getAdminData(token: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/auth/profile`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },

      cache: "no-store",
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.message || "Failed to fetch admin profile");
  }

  return data;
}