import { redirect } from "next/navigation";
import { resumePath } from "app/config";

export default function Resume() {
  redirect(resumePath);
}
