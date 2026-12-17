import { cookies } from "next/headers";
import Workspace from "./Workspace";

// Only the API authorizes access. Avoid probing it for signed-out visitors.
export default async function Login() {
  const jar = await cookies();
  return <Workspace hasSession={jar.has("sid")} />;
}
