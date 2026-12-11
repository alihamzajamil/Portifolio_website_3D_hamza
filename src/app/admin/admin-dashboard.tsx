"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock3,
  Code2,
  FilePlus2,
  FolderKanban,
  LayoutDashboard,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ContentType = "Project" | "Experience" | "Blog post" | "Skill";
type ContentStatus = "Published" | "Draft";
type Section = "Overview" | ContentType;

type ContentItem = {
  id: string;
  title: string;
  type: ContentType;
  description: string;
  status: ContentStatus;
  updatedAt: string;
};

type ContentForm = Pick<ContentItem, "title" | "type" | "description" | "status">;

const initialContent: ContentItem[] = [
  {
    id: "project-prospectai",
    title: "ProspectAI",
    type: "Project",
    description: "AI sales agent with lead scoring and human-approved outreach.",
    status: "Published",
    updatedAt: "Today",
  },
  {
    id: "project-marketlens",
    title: "MarketLens",
    type: "Project",
    description: "Research on 98 years of S&P 500 data with ML and backtests.",
    status: "Published",
    updatedAt: "Yesterday",
  },
  {
    id: "experience-product",
    title: "Product engineer",
    type: "Experience",
    description: "Sample role focused on building thoughtful web products.",
    status: "Published",
    updatedAt: "Jun 8",
  },
  {
    id: "blog-milestone",
    title: "A small milestone",
    type: "Blog post",
    description: "A short sample post about making room to write.",
    status: "Draft",
    updatedAt: "Jun 6",
  },
  {
    id: "skill-nextjs",
    title: "Next.js",
    type: "Skill",
    description: "App Router, server rendering, and interactive interfaces.",
    status: "Published",
    updatedAt: "Jun 4",
  },
  {
    id: "project-quizup",
    title: "QuizUp",
    type: "Project",
    description: "AI-generated practice quizzes with saved attempts and scores.",
    status: "Published",
    updatedAt: "Jun 1",
  },
];

const navigation: { label: Section; icon: LucideIcon }[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Project", icon: FolderKanban },
  { label: "Experience", icon: Briefcase },
  { label: "Blog post", icon: BookOpen },
  { label: "Skill", icon: Zap },
];

const sectionLabel: Record<Section, string> = {
  Overview: "All content",
  Project: "Projects",
  Experience: "Experience",
  "Blog post": "Blog posts",
  Skill: "Skills",
};

const emptyForm: ContentForm = {
  title: "",
  type: "Project",
  description: "",
  status: "Draft",
};

export default function AdminDashboard() {
  const [content, setContent] = useState(initialContent);
  const [activeSection, setActiveSection] = useState<Section>("Overview");
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ContentItem | null>(null);

  const activeContentType = activeSection === "Overview" ? null : activeSection;
  const visibleContent = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return content.filter((item) => {
      const matchesSection = !activeContentType || item.type === activeContentType;
      const matchesSearch =
        !normalizedSearch ||
        `${item.title} ${item.description} ${item.type}`
          .toLowerCase()
          .includes(normalizedSearch);
      return matchesSection && matchesSearch;
    });
  }, [activeContentType, content, search]);

  const openNewItem = () => {
    setEditingItem(null);
    setDialogOpen(true);
  };

  const saveItem = (form: ContentForm) => {
    if (editingItem) {
      setContent((items) =>
        items.map((item) =>
          item.id === editingItem.id
            ? { ...item, ...form, updatedAt: "Just now" }
            : item,
        ),
      );
    } else {
      setContent((items) => [
        {
          ...form,
          id: `sample-${Date.now()}`,
          updatedAt: "Just now",
        },
        ...items,
      ]);
    }
    setDialogOpen(false);
    setEditingItem(null);
  };

  const deleteItem = (id: string) => {
    setContent((items) => items.filter((item) => item.id !== id));
  };

  const counts = {
    Project: content.filter((item) => item.type === "Project").length,
    Experience: content.filter((item) => item.type === "Experience").length,
    "Blog post": content.filter((item) => item.type === "Blog post").length,
    Skill: content.filter((item) => item.type === "Skill").length,
  };

  const startEdit = (item: ContentItem) => {
    setEditingItem(item);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f4f6f9] text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="flex h-[76px] items-center gap-3 border-b border-slate-100 px-6">
          <div className="grid size-10 place-items-center rounded-xl bg-slate-950 text-sm font-bold text-white">
            AH
          </div>
          <div>
            <p className="text-sm font-semibold leading-5">Portfolio admin</p>
            <p className="text-xs text-slate-500">Content workspace</p>
          </div>
        </div>

        <div className="px-4 pt-7">
          <p className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Workspace
          </p>
          <nav aria-label="Admin navigation" className="space-y-1">
            {navigation.map(({ label, icon: Icon }) => {
              const active = activeSection === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setActiveSection(label);
                    setSearch("");
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                    active
                      ? "bg-slate-900 font-semibold text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                  }`}
                >
                  <Icon className="size-[18px]" strokeWidth={1.8} />
                  <span className="flex-1">{sectionLabel[label]}</span>
                  {label !== "Overview" && (
                    <span
                      className={`text-xs ${active ? "text-slate-300" : "text-slate-400"}`}
                    >
                      {counts[label]}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-100 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="grid size-9 place-items-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
              AH
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Ali Hamza</p>
              <p className="text-xs text-slate-500">Portfolio owner</p>
            </div>
            <span className="size-2 rounded-full bg-emerald-500" aria-label="Online" />
          </div>
          <p className="px-1 pt-3 text-[11px] leading-4 text-slate-400">
            Preview workspace · changes are temporary
          </p>
        </div>
      </aside>

      <main className="min-h-screen lg:pl-64">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-7 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-lg bg-slate-950 text-xs font-bold text-white lg:hidden">
              AH
            </div>
            <div>
              <p className="text-xs text-slate-500">Portfolio / Admin</p>
              <p className="text-sm font-semibold">{sectionLabel[activeSection]}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              <span className="hidden sm:inline">View website</span>
              <ArrowUpRight className="size-4" />
            </Link>
            <button
              type="button"
              onClick={openNewItem}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-indigo-600 px-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 sm:px-4"
            >
              <Plus className="size-4" />
              <span className="hidden sm:inline">Add content</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </header>

        <div className="border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <nav aria-label="Admin sections" className="flex gap-2 overflow-x-auto">
            {navigation.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setActiveSection(label);
                  setSearch("");
                }}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold ${
                  activeSection === label
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <Icon className="size-3.5" />
                {sectionLabel[label]}
              </button>
            ))}
          </nav>
        </div>

        <div className="mx-auto max-w-[1440px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10">
          {activeSection === "Overview" ? (
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  <Sparkles className="size-3.5" />
                  Your workspace
                </div>
                <h1 className="font-sans text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  Good morning, Ali
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  A simple place to manage the content on your portfolio.
                </p>
              </div>
              <p className="max-w-sm text-xs leading-5 text-slate-500 sm:text-right">
                This is a UI preview with sample data. Changes stay in memory and
                reset when you refresh.
              </p>
            </div>
          ) : (
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h1 className="font-sans text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  {sectionLabel[activeSection]}
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Add, edit, and organize your {sectionLabel[activeSection].toLowerCase()}.
                </p>
              </div>
              <p className="text-xs text-slate-500">
                Sample preview · not connected to a database
              </p>
            </div>
          )}

          {activeSection === "Overview" && (
            <section aria-label="Content summary" className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                label="Projects"
                value={counts.Project}
                note="portfolio items"
                icon={FolderKanban}
                color="indigo"
              />
              <StatCard
                label="Experience"
                value={counts.Experience}
                note="sample roles"
                icon={Briefcase}
                color="blue"
              />
              <StatCard
                label="Blog posts"
                value={counts["Blog post"]}
                note="articles and drafts"
                icon={BookOpen}
                color="amber"
              />
              <StatCard
                label="Skills"
                value={counts.Skill}
                note="listed on your profile"
                icon={Code2}
                color="emerald"
              />
            </section>
          )}

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_20px_-16px_rgba(15,23,42,0.35)]">
            <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <h2 className="font-sans text-base font-semibold text-slate-950">
                  {activeSection === "Overview" ? "Recently updated" : sectionLabel[activeSection]}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {activeSection === "Overview"
                    ? "A quick look at your portfolio content."
                    : `${visibleContent.length} ${visibleContent.length === 1 ? "item" : "items"} in this section.`}
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <label className="relative block">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search content"
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 sm:w-56"
                  />
                </label>
                <button
                  type="button"
                  onClick={openNewItem}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  <FilePlus2 className="size-4" />
                  New item
                </button>
              </div>
            </div>

            {visibleContent.length ? (
              <>
                <div className="hidden grid-cols-[minmax(0,1.6fr)_140px_130px_120px_92px] items-center gap-4 bg-slate-50 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400 md:grid">
                  <span>Title</span>
                  <span>Type</span>
                  <span>Status</span>
                  <span>Updated</span>
                  <span className="text-right">Actions</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {visibleContent.map((item) => (
                    <ContentRow
                      key={item.id}
                      item={item}
                      onEdit={() => startEdit(item)}
                      onDelete={() => deleteItem(item.id)}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="px-6 py-16 text-center">
                <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-slate-100 text-slate-500">
                  <Search className="size-5" />
                </div>
                <h3 className="mt-4 font-sans text-sm font-semibold text-slate-900">No matching content</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Try another search or add a new item to this section.
                </p>
                <button
                  type="button"
                  onClick={openNewItem}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  <Plus className="size-4" />
                  Add content
                </button>
              </div>
            )}
          </section>

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4 text-sm text-indigo-950">
            <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-white text-indigo-600 shadow-sm">
              <CheckCircle2 className="size-4" />
            </div>
            <div>
              <p className="font-semibold">Preview mode</p>
              <p className="mt-0.5 text-xs leading-5 text-indigo-900/75">
                Add, edit, and delete actions work for this session. Connect a
                database and authentication when you are ready to make changes permanent.
              </p>
            </div>
          </div>
        </div>
      </main>

      <ContentEditor
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        item={editingItem}
        defaultType={activeContentType ?? "Project"}
        onSave={saveItem}
      />
    </div>
  );
}

function StatCard({
  label,
  value,
  note,
  icon: Icon,
  color,
}: {
  label: string;
  value: number;
  note: string;
  icon: LucideIcon;
  color: "indigo" | "blue" | "amber" | "emerald";
}) {
  const iconStyles = {
    indigo: "bg-indigo-50 text-indigo-600",
    blue: "bg-sky-50 text-sky-600",
    amber: "bg-amber-50 text-amber-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_4px_20px_-16px_rgba(15,23,42,0.35)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-950">{value}</p>
          <p className="mt-1 text-xs text-slate-400">{note}</p>
        </div>
        <div className={`grid size-10 place-items-center rounded-xl ${iconStyles[color]}`}>
          <Icon className="size-5" strokeWidth={1.8} />
        </div>
      </div>
    </article>
  );
}

function ContentRow({
  item,
  onEdit,
  onDelete,
}: {
  item: ContentItem;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const TypeIcon = navigation.find(({ label }) => label === item.type)?.icon ?? Code2;

  return (
    <article className="grid gap-4 px-5 py-4 md:grid-cols-[minmax(0,1.6fr)_140px_130px_120px_92px] md:items-center md:px-6">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
        <h3 className="truncate font-sans text-sm font-semibold text-slate-900">{item.title}</h3>
          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 md:hidden">
            {item.type}
          </span>
        </div>
        <p className="mt-1 line-clamp-1 text-xs text-slate-500">{item.description}</p>
      </div>
      <div className="hidden items-center gap-2 text-sm text-slate-600 md:flex">
        <TypeIcon className="size-4 text-slate-400" />
        {item.type}
      </div>
      <div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
            item.status === "Published"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-amber-50 text-amber-700"
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${
              item.status === "Published" ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
          {item.status}
        </span>
      </div>
      <div className="flex items-center gap-1.5 text-xs text-slate-500">
        <Clock3 className="size-3.5 text-slate-400" />
        {item.updatedAt}
      </div>
      <div className="flex items-center justify-end gap-1">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${item.title}`}
          className="grid size-9 place-items-center rounded-lg text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-700"
        >
          <Pencil className="size-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${item.title}`}
          className="grid size-9 place-items-center rounded-lg text-slate-500 transition hover:bg-rose-50 hover:text-rose-700"
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </article>
  );
}

function ContentEditor({
  open,
  onOpenChange,
  item,
  defaultType,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: ContentItem | null;
  defaultType: ContentType;
  onSave: (form: ContentForm) => void;
}) {
  const [form, setForm] = useState<ContentForm>(emptyForm);

  useEffect(() => {
    if (!open) return;
    setForm(
      item
        ? {
            title: item.title,
            type: item.type,
            description: item.description,
            status: item.status,
          }
        : { ...emptyForm, type: defaultType },
    );
  }, [defaultType, item, open]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(form);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl rounded-2xl border-slate-200 bg-white p-0 text-slate-900 shadow-2xl">
        <DialogHeader className="border-b border-slate-100 px-6 py-5 text-left">
          <DialogTitle className="font-sans text-lg font-semibold text-slate-950">
            {item ? "Edit content" : "Add portfolio content"}
          </DialogTitle>
          <DialogDescription className="pt-1 text-sm text-slate-500">
            Create a sample entry for your portfolio preview.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4 px-6 py-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Content type
              <select
                value={form.type}
                onChange={(event) =>
                  setForm((current) => ({ ...current, type: event.target.value as ContentType }))
                }
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              >
                <option>Project</option>
                <option>Experience</option>
                <option>Blog post</option>
                <option>Skill</option>
              </select>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Status
              <select
                value={form.status}
                onChange={(event) =>
                  setForm((current) => ({ ...current, status: event.target.value as ContentStatus }))
                }
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              >
                <option>Draft</option>
                <option>Published</option>
              </select>
            </label>
          </div>

          <label className="block text-sm font-medium text-slate-700">
            Title
            <input
              required
              autoFocus
              value={form.title}
              onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
              placeholder="Give this item a title"
              className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal outline-none placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Short description
            <textarea
              rows={4}
              value={form.description}
              onChange={(event) =>
                setForm((current) => ({ ...current, description: event.target.value }))
              }
              placeholder="Add a short summary"
              className="mt-1.5 w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal outline-none placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            />
          </label>

          <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!form.title.trim()}
              className="h-10 rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {item ? "Save changes" : "Add to preview"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
