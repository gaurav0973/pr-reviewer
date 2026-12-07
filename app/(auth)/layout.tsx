import { Backdrop } from "@/components/chaiui/backdrop";
import { requireUnauth } from "../../features/auth/actions";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireUnauth();
  return (
    <div className="flex min-h-screen flex-1 flex-col items-center justify-center px-6 py-12">
      <Backdrop />
      <main className="w-full max-w-sm">{children}</main>
    </div>
  );
}
