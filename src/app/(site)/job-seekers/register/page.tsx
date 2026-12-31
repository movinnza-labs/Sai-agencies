import type { Metadata } from "next";
import { Suspense } from "react";
import { ClientPage } from "@/components/v2/client/ClientPage";
import { RegisterForm, RegisterFormFromUrl } from "@/components/v2/inner/RegisterForm";
import { seo } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.register);

export default function RegisterPage() {
  return (
    <ClientPage
      page="register"
      form={
        <Suspense fallback={<RegisterForm />}>
          <RegisterFormFromUrl />
        </Suspense>
      }
    />
  );
}
