interface ResponsibleProps {
  relator: string;
}

export default function Responsible({ relator }: ResponsibleProps) {
  return <td className="px-4 py-4 text-zinc-300">{relator}</td>;
}
