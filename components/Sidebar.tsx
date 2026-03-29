"use client";

import Link from "next/link";
import Image from "next/image";
import { navItems } from "@/constants";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface Props {
  fullName: string;
  email: string;
}

const Sidebar = ({ fullName, email }: Props) => {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link href="/" className="flex items-center gap-3 px-2">
        <div
          className="w-7 h-7 flex-shrink-0 bg-cyan-400"
          style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
        />
        <span className="hidden lg:block text-xl font-bold text-cyan-400 uppercase" style={{ letterSpacing: "0.2em" }}>
          Store<span style={{ color: "#f472b6" }}>That</span>
        </span>
      </Link>

      <nav className="sidebar-nav">
        <ul className="flex flex-1 flex-col gap-6">
          {navItems.map(({ url, name, icon }) => (
            <Link key={name} href={url} className="lg:w-full">
              <li className={cn("sidebar-nav-item", pathname === url && "shad-active")}>
                <Image src={icon} alt={name} width={24} height={24} className={cn("nav-icon", pathname === url && "nav-icon-active")} />
                <p className="hidden lg:block">{name}</p>
              </li>
            </Link>
          ))}
        </ul>
      </nav>

      <div className="sidebar-user-info">
        <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-sm border border-cyan-500/30 bg-cyan-500/10" style={{ color: "#22d3ee", fontSize: "18px" }}>
          ◈
        </div>
        <div className="hidden lg:block">
          <p className="subtitle-2 capitalize">{fullName}</p>
          <p className="caption">{email}</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
