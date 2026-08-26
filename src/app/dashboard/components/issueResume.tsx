import Link from "next/link";

interface issueResumeProp {
  resume: string;
  ticket_key: string;
}

export default function issueResume({ resume, ticket_key }: issueResumeProp) {
  return (
    <td className="max-w-[300px] px-4 py-4 text-blue-400 underline cursor-pointer">
      <Link href={`/dashboard/${ticket_key}`}>{resume}</Link>
    </td>
  );
}
