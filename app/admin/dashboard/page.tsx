import { headers } from "next/headers";
import Image from "next/image";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { signOut } from "@/lib/action/auth-action";

export default async function SocialDashboard() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const user = session.user;

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        <div className="bg-white shadow-2xl rounded-3xl p-10 border">

          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <Image
                src={user?.image || "/avatar.png"}
                alt={user?.name || "User Avatar"}
                width={60}
                height={60}
                className="rounded-full border"
              />
              <div>
                <h1 className="text-3xl font-bold">Welcome {user?.name}</h1>
                <p className="text-muted-foreground">{user?.email}</p>
              </div>
            </div>

            <form action={signOut}>
              <button className="p-3 rounded-2xl bg-red-400 text-white">
                Logout
              </button>
            </form>
          </div>

          <div className="p-6 rounded-2xl border bg-slate-50">
            <p className="text-sm text-muted-foreground">Status</p>
            <h3 className="text-xl font-semibold mt-1 text-green-600">
              Logged In
            </h3>
          </div>
        </div>
      </div>
    </main>
  );
}
