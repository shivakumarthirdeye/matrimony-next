import { redirect } from "@/i18n/navigation";

export default async function MembershipPlansPage({ params }) {
  const { locale } = await params;
  redirect({ href: "/login", locale });
}
