"useClien";

import Header from "./components/header";
import Lista from "./components/Lista";

export default function DashboardPage({
  params,
}: {
  params: { chave: string };
}) {
  return (
    <main className="flex flex-col ">
      <Header />
      <div className="p-2">N2 - Service Desk</div>

      <div>
        <Lista />
      </div>
    </main>
  );
}
