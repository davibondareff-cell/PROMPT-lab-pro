import Link from "next/link";
import { PromptVerseLogo } from "@/components/icons";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center py-12">
      <div className="mx-auto grid w-[350px] gap-6">
        <div className="grid gap-2 text-center">
            <Link href="/" className="mb-4 flex items-center justify-center space-x-2">
                <PromptVerseLogo className="h-8 w-8 text-primary" />
                <h1 className="text-3xl font-bold font-headline">PromptVerse</h1>
            </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
