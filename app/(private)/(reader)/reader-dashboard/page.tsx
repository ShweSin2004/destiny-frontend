import { readingRequestApi } from "@/api/reading-request";
import Bar from "@/components/Bar";
import ReaderPanel from "@/components/ReaderPanel/ReaderPanel";

export default async function ReaderDashboard() {
    return (
        <>
        <Bar/>
        <ReaderPanel/>
        </>
    )
}