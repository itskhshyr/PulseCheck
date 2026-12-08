import LoginCard from "@/components/login/LoginCard";

export default function LoginPage() {
  return (
    <main className="flex min-h-[calc(100svh-1.5rem)] items-center justify-center bg-[radial-gradient(ellipse_at_50%_0%,#e5eaff_0%,#f5f7ff_48%,#eef2ff_100%)] p-3 sm:min-h-[calc(100svh-2.5rem)] sm:p-8">
      <LoginCard />
    </main>
  );
}
