import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/action/auth-action";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const authToken = cookieStore.get("better-auth.session_data");

  if (!authToken) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <div className="bg-white shadow-xl rounded-3xl p-10 border">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome back! You are successfully authenticated.
              </p>
            </div>

            <div className="w-14 h-14 rounded-full bg-slate-200 flex items-center justify-center text-xl font-semibold">
              A
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border">
              <p className="text-sm text-muted-foreground">Status</p>
              <h3 className="text-xl font-semibold mt-1">Active Session</h3>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border">
              <p className="text-sm text-muted-foreground">Auth System</p>
              <h3 className="text-xl font-semibold mt-1">Better Auth</h3>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border">
              <p className="text-sm text-muted-foreground">Environment</p>
              <h3 className="text-xl font-semibold mt-1">Development</h3>
            </div>
          </div>

          <div className="mt-10 flex justify-end">
            <form action={signOut}>
              <button className="p-3 rounded-2xl bg-red-400 text-white">
                Logout
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
