"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import { blocksData, BlockCategory } from "@/lib/blocks-data";

const CATEGORY_ICONS: Record<string, string> = {
  ai: "solar:cpu-bolt-bold-duotone",
  application: "solar:widget-bold-duotone",
  charts: "solar:chart-bold-duotone",
  "e-commerce": "solar:bag-bold-duotone",
  marketing: "solar:megaphone-bold-duotone",
};

function getCategoryIcon(slug: string) {
  return CATEGORY_ICONS[slug] ?? "solar:box-bold-duotone";
}

function getActiveCategory(pathname: string): string | null {
  const match = pathname.match(/^\/([^/]+)/);
  return match ? match[1] : null;
}

function getActivePath(pathname: string): string {
  // pathname is like /ai/messages/assistant-message
  return pathname.startsWith("/") ? pathname.slice(1) : pathname;
}

interface GroupSectionProps {
  category: BlockCategory;
  isOpen: boolean;
  activePath: string;
  onToggle: () => void;
}

function GroupSection({ category, isOpen, activePath, onToggle }: GroupSectionProps) {
  const isCategoryActive = category.groups.some((g) =>
    g.variants.some((v) => v.path === activePath)
  );

  return (
    <div>
      {/* Category header */}
      <button
        onClick={onToggle}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors mb-1 ${
          isCategoryActive
            ? "text-violet-400"
            : "text-zinc-500 hover:text-zinc-300"
        }`}
      >
        <span className="flex items-center gap-2">
          <Icon icon={getCategoryIcon(category.slug)} width={14} />
          {category.label}
        </span>
        <Icon
          icon="solar:alt-arrow-down-linear"
          width={12}
          className={`transition-transform duration-200 ${isOpen ? "rotate-0" : "-rotate-90"}`}
        />
      </button>

      {/* Groups */}
      {isOpen && (
        <div className="mb-3">
          {category.groups.map((group) => {
            const isGroupActive = group.variants.some((v) => v.path === activePath);
            return (
              <GroupItems
                key={group.slug}
                groupSlug={group.slug}
                groupLabel={group.label}
                variants={group.variants}
                activePath={activePath}
                isGroupActive={isGroupActive}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

interface GroupItemsProps {
  groupSlug: string;
  groupLabel: string;
  variants: { slug: string; label: string; path: string }[];
  activePath: string;
  isGroupActive: boolean;
}

function GroupItems({ groupSlug, groupLabel, variants, activePath, isGroupActive }: GroupItemsProps) {
  const [open, setOpen] = useState(isGroupActive);

  useEffect(() => {
    if (isGroupActive) setOpen(true);
  }, [isGroupActive]);

  return (
    <div className="mb-0.5">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between px-3 py-1.5 rounded-md text-xs transition-colors ${
          isGroupActive
            ? "text-zinc-200 font-medium"
            : "text-zinc-500 hover:text-zinc-300"
        }`}
      >
        <span>{groupLabel}</span>
        <Icon
          icon="solar:alt-arrow-down-linear"
          width={11}
          className={`transition-transform duration-150 ${open ? "rotate-0" : "-rotate-90"}`}
        />
      </button>

      {open && (
        <div className="ml-3 border-l border-zinc-800 pl-2">
          {variants.map((variant) => {
            const isActive = variant.path === activePath;
            return (
              <Link
                key={variant.slug}
                href={`/${variant.path}`}
                className={`block px-2 py-1 rounded-md text-xs truncate transition-colors ${
                  isActive
                    ? "bg-violet-500/20 text-violet-300 font-medium"
                    : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
                }`}
              >
                {variant.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function BlocksSidebar() {
  const pathname = usePathname();
  const activePath = getActivePath(pathname);
  const activeCategory = getActiveCategory(pathname);

  // Which categories are expanded
  const [openCategories, setOpenCategories] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    if (activeCategory) initial.add(activeCategory);
    return initial;
  });

  function toggleCategory(slug: string) {
    setOpenCategories((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }

  // Total block count
  const totalBlocks = blocksData.reduce(
    (acc, cat) => acc + cat.groups.reduce((a, g) => a + g.variants.length, 0),
    0
  );

  return (
    <aside
      className="flex flex-col shrink-0 h-full overflow-hidden border-r border-zinc-800"
      style={{ width: 260, background: "#0f0f11" }}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-zinc-800 shrink-0">
        <div
          className="flex items-center justify-center w-7 h-7 rounded-lg"
          style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)" }}
        >
          <Icon icon="solar:layers-bold" className="text-white" width={15} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-zinc-100 leading-none mb-0.5">HeroUI Blocks</p>
          <p className="text-xs text-zinc-500">{totalBlocks} components</p>
        </div>
      </div>

      {/* Scrollable nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
        {blocksData.map((category) => (
          <GroupSection
            key={category.slug}
            category={category}
            isOpen={openCategories.has(category.slug)}
            activePath={activePath}
            onToggle={() => toggleCategory(category.slug)}
          />
        ))}
      </nav>

      {/* Footer */}
      <div className="shrink-0 px-4 py-3 border-t border-zinc-800">
        <p className="text-xs text-zinc-600">heroui-blocks-ts</p>
      </div>
    </aside>
  );
}
