import Link from "next/link";

interface issueResumeProp {
  resume: string;
}

export default function issueResume({ resume }: issueResumeProp) {
  return (
    <td className="max-w-[300px] px-4 py-4 text-zinc-300">
      <Link href={"#"}>{resume}</Link>
    </td>
  );
}
