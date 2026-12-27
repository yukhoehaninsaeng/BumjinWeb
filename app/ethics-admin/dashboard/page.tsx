import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ETHICS_COOKIE_NAME, verifyEthicsToken } from "@/lib/ethics-auth";
import { EthicsAdminDashboard } from "./EthicsAdminDashboard";

export const dynamic = "force-dynamic";

export default async function EthicsAdminDashboardPage() {
  const store = await cookies();
  const token = store.get(ETHICS_COOKIE_NAME)?.value;
  if (!token || !verifyEthicsToken(token)) {
    redirect("/ethics-admin");
  }

  return <EthicsAdminDashboard />;
}
