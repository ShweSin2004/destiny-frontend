import { accountApi } from "@/api/account-api";
import Bar from "@/components/Bar";
import Services from "@/components/UserPanel/Services";

export default async  function servicePage() {
  const res = await accountApi.getAllReaders()
  
  return (
    <>
      <Bar />
      <Services allReaders={res.data.data ?? []}/>
    </>
  );
}
