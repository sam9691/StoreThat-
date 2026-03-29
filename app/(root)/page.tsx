import Image from "next/image";
import Link from "next/link";
import { Models } from "node-appwrite";
import ActionDropdown from "@/components/ActionDropdown";
import { Chart } from "@/components/Chart";
import { FormattedDateTime } from "@/components/FormattedDateTime";
import { Thumbnail } from "@/components/Thumbnail";
import { getFiles, getTotalSpaceUsed } from "@/lib/actions/file.actions";
import { convertFileSize, getUsageSummary } from "@/lib/utils";

const Dashboard = async () => {
  const [files, totalSpace] = await Promise.all([
    getFiles({ types: [], limit: 10 }),
    getTotalSpaceUsed(),
  ]);
  const usageSummary = getUsageSummary(totalSpace);

  return (
    <div className="dashboard-container">
      <section>
        <Chart used={totalSpace.used} />

        <ul className="dashboard-summary-list">
          {usageSummary.map((summary) => (
            <Link href={summary.url} key={summary.title} className="dashboard-summary-card group">
              <div className="flex items-center gap-4">
                <Image
                  src={summary.icon}
                  width={48}
                  height={48}
                  alt={summary.title}
                  className="w-12 h-12 object-contain flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="summary-type-title tracking-widest uppercase text-xs">{summary.title}</p>
                  <p className="summary-type-size font-mono text-left">{convertFileSize(summary.size) || "0 B"}</p>
                  <FormattedDateTime date={summary.latestDate} className="text-xs" style={{color:"#155e75"}} />
                </div>
              </div>
            </Link>
          ))}
        </ul>
      </section>

      <section className="dashboard-recent-files">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-1 h-5 bg-cyan-400 shadow-[0_0_8px_rgba(0,255,255,0.8)]" />
          <h2 className="h3 xl:h2 text-cyan-300 tracking-wider uppercase">Recent Uploads</h2>
        </div>

        {files.documents.length > 0 ? (
          <ul className="flex flex-col gap-4">
            {files.documents.map((file: Models.Document) => (
              <Link
                href={file.url}
                target="_blank"
                className="flex items-center gap-3 p-3 rounded-sm border border-cyan-500/10 bg-black/20 hover:border-cyan-500/30 hover:bg-black/40 transition-all group"
                key={file.$id}
              >
                <Thumbnail type={file.type} extension={file.extension} url={file.url} />
                <div className="recent-file-details">
                  <div className="flex flex-col gap-1">
                    <p className="recent-file-name">{file.name}</p>
                    <FormattedDateTime date={file.$createdAt} className="caption text-cyan-800" />
                  </div>
                  <ActionDropdown file={file} />
                </div>
              </Link>
            ))}
          </ul>
        ) : (
          <div className="mt-10 text-center space-y-3">
            <div className="text-4xl text-cyan-900">◈</div>
            <p className="empty-list tracking-widest">NO FILES IN GRID</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
