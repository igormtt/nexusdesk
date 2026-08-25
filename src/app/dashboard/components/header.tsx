export default function Header() {
  return (
    <header className="flex">
      <div className="flex justify-between flex-1 p-2">
        <div>Nexus Desk</div>
        <div>
          <input
            type="text"
            placeholder="Pesquisar..."
            className="flex border border-slate-950 p-1 rounded text-gray-300-400 w-96"
          />
        </div>
        <div>
          <span>CFG</span>
          <span>IG</span>
        </div>
      </div>
    </header>
  );
}
