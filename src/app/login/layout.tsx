import DefaultLayout from "@/components/Layout/DefaultLayout";

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DefaultLayout>{children}</DefaultLayout>;
}
