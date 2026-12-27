import { redirect } from "next/navigation";

type Props = {
  params: Promise<{ path?: string[] }>;
};

export default async function TamilRouteRedirect({ params }: Props) {
  const { path = [] } = await params;
  redirect(`/en${path.length ? `/${path.join("/")}` : ""}`);
}
