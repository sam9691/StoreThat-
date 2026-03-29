import { Models } from "node-appwrite";
import Link from "next/link";
import Thumbnail from "@/components/Thumbnail";
import { convertFileSize } from "@/lib/utils";
import FormattedDateTime from "@/components/FormattedDateTime";
import ActionDropdown from "@/components/ActionDropdown";

const Card = ({ file }: { file: Models.Document }) => {
  return (
    <Link href={file.url} target="_blank" className="file-card group">
      <div className="flex justify-between">
        <Thumbnail
          type={file.type}
          extension={file.extension}
          url={file.url}
          className="!size-20"
          imageClassName="!size-11"
        />
        <div className="flex flex-col items-end justify-between">
          <ActionDropdown file={file} />
          <p className="body-1 text-cyan-500 font-mono">{convertFileSize(file.size)}</p>
        </div>
      </div>

      <div className="file-card-details">
        <div className="neon-line opacity-50" />
        <p className="subtitle-2 line-clamp-1 text-cyan-300 tracking-wide mt-2">{file.name}</p>
        <FormattedDateTime date={file.$createdAt} className="body-2 text-cyan-700" />
        <p className="caption line-clamp-1 text-cyan-800">
          <span className="text-cyan-700">NODE:</span> {file.owner.fullName}
        </p>
      </div>
    </Link>
  );
};

export default Card;
