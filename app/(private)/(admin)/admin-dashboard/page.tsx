import Bar from "@/components/Bar";
import AdminPanel from "@/components/AdminPanel/AdminPanel";
import { accountApi } from "@/api/account-api";
import { deckApi } from "@/api/deck-api";

export default async function AdminDashboard() {
  const [allUsers,  alldecks] = await Promise.all([
    accountApi.getAllusers(),
    deckApi.getAllDecks()
  ]);

  return (
    <>
      <Bar />
      <AdminPanel
        allUsers={allUsers.data.data ?? []}
        deckList={alldecks.data.data ?? []}
      />
    </>
  );
}
