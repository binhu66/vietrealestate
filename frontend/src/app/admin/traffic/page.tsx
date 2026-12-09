import { redirect } from "next/navigation";

export const runtime = "edge";

export default function TrafficPage() {
  redirect("https://leminh.binhorizon.com/admin/traffic?host=binhorizon.com");
}
