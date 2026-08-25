interface StatusProps {
  status: string;
}

export default function Status({ status }: StatusProps) {
  return (
    <span className="rounded-md bg-yellow-500/10 px-2 py-1 text-xs font-medium text-yellow-400">
      {status}
    </span>
  );
}
