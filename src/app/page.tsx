import { HomePage } from "@/components/site/HomePage";
import { getCmsStore } from "@/lib/cms/repository";

export const dynamic = "force-dynamic";

export default async function Page() {
  const store = await getCmsStore();
  return <HomePage store={store} />;
}
