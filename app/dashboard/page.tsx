import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  // console.log("authtoken", authToken)

  // const token = authToken?.value

  // const response = await getAdminData(token)

  // // Is user authorized
  // if(response.role !== "admin"){
  //     redirect("/")
  // }

  const cookieStore = await cookies();
  const authToken = cookieStore.get("better-auth.session_data");
  if (!authToken) {
    redirect("/login");
  }
  return <h1>Welcome</h1>;
}



