import Link from "next/link"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { FileText, Plus, FolderOpen, ArrowRight } from "lucide-react"
import { PendingSubmissions } from "@/components/PendingSubmissions"
import { RepositoryFactory } from "@/lib/repositories"
import type { Project, WorkLog } from "@/types/shared"
import { WorkerActionRow } from "@/components/WorkerActionRow"
import { getAuthUser, resolveRepositoryContext } from "@/utils/auth"
import { FORM_STATUS_LABELS, FORM_STATUS_CLASSES } from "@/lib/constants/constantValues"
import { LargeTitle, Section, Row, Stat, Btn, Empty } from "@/components/native/ui"
import { isNativeBundle } from "@/lib/native-mode"

const RECENT_LOGS_SHOWN = 6

interface DashboardWorkLog extends Omit<WorkLog, '_id' | 'project'> {
  _id: string
  project: string
  status?: string
}

interface DashboardProject extends Omit<Project, '_id'> {
  _id: string
}

async function getInitialData(tenantId: ReturnType<typeof resolveRepositoryContext>) {
  try {
    const data = await RepositoryFactory.withRepositories(
      async ({ projects: projectRepo, workLogs: workLogRepo }) => {
        const [projects, workLogs, totalLogs] = await Promise.all([
          projectRepo.findSummary(),
          workLogRepo.findRecent(50),
          workLogRepo.count(),
        ]);

        return { projects, workLogs, totalLogs };
      },
      tenantId,
    );

    const typedProjects: DashboardProject[] = data.projects.map(project => ({
      _id: String(project._id),
      name: project.name,
      description: project.description
    }));

    const typedWorkLogs: DashboardWorkLog[] = data.workLogs.map(log => ({
      _id: String(log._id),
      date: new Date(log.date),
      project: log.project?.toString() || '',
      author: log.author?.toString() || '',
      workDescription: log.workDescription || '',
      personnel: log.personnel || [],
      equipment: log.equipment || [],
      materials: log.materials || [],
      weather: log.weather,
      temperature: log.temperature,
      notes: log.notes,
      status: log.status,
      createdAt: log.createdAt,
      updatedAt: log.updatedAt
    }));

    return {
      projects: typedProjects,
      workLogs: typedWorkLogs,
      totalLogs: data.totalLogs,
    };
  } catch (error) {
    console.error("Error fetching initial data:", error);
    return {
      projects: [],
      workLogs: [],
      totalLogs: 0,
    };
  }
}

function StatCard({ label, value, hint, href }: { label: string; value: string; hint?: string; href?: string }) {
  const body = (
    <>
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-3xl font-bold">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </>
  )

  if (href) {
    return (
      <Link
        href={href}
        className="block rounded-md border bg-card p-4 transition-shadow hover:shadow-md hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {body}
      </Link>
    )
  }

  return (
    <div className="rounded-md border bg-card p-4 transition-shadow hover:shadow-md">
      {body}
    </div>
  )
}

export default async function HomePage() {
  const authUser = await getAuthUser();
  if (!authUser) {
    redirect("/login");
  }

  const initialData = await getInitialData(resolveRepositoryContext(authUser));
  const isWorker = authUser?.role === 'user';

  const { projects, workLogs, totalLogs } = initialData;
  const recentLogs = workLogs.slice(0, RECENT_LOGS_SHOWN);
  const projectNames = new Map(projects.map((p) => [p._id, p.name]));
  const lastEntry = workLogs[0]?.date
    ? new Date(workLogs[0].date).toLocaleDateString()
    : '—';

  if (isNativeBundle()) {
    const today = new Date().toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
    })
    const entryDate = (value: Date | string) => new Date(value).toLocaleDateString("en-GB")
    const nativeLastEntry = workLogs[0]?.date ? entryDate(workLogs[0].date) : null

    return (
      <div className={isWorker ? "pb-4" : "tb-wide pb-4"}>
        <LargeTitle sub={today}>Today</LargeTitle>

        {isWorker && authUser ? (
          <div className="mx-4 mt-2">
            <WorkerActionRow userId={authUser.userId} tenantId={authUser.tenantId!} />
          </div>
        ) : (
          <Section>
            <div className="flex items-stretch">
              <Stat value={String(totalLogs)} label="Work logs" icon="logs" />
              <span aria-hidden className="my-3 w-[0.5px] shrink-0 bg-[color:var(--ios-sep)]" />
              <Stat value={String(projects.length)} label="Projects" icon="sites" />
            </div>
            {nativeLastEntry && (
              <>
                <div aria-hidden className="mx-4 h-[0.5px] bg-[color:var(--ios-sep)]" />
                <p className="t-footnote t-secondary px-4 py-2.5">Last entry {nativeLastEntry}</p>
              </>
            )}
          </Section>
        )}

        <div className={isWorker ? undefined : "tb-home-grid"}>
        <Section
          title="Recent logs"
          icon="logs"
          action={
            recentLogs.length > 0 ? (
              <Link
                href="/worklogs"
                className="ios-tap t-footnote inline-flex items-center font-semibold text-[color:var(--ios-ink)]"
              >
                All
              </Link>
            ) : null
          }
        >
          {recentLogs.length === 0 ? (
            <Empty
              icon="doc"
              title="No work logs yet"
              text="Nothing is recorded on this account. Start with today's site."
            >
              <Btn href="/logs/new">Start today&apos;s log</Btn>
            </Empty>
          ) : (
            recentLogs.map((log) => (
              <Row
                key={log._id}
                href={`/worklogs/${log._id}`}
                chevron
                title={
                  <span className="font-semibold">
                    {projectNames.get(log.project) ?? 'Unknown project'}
                  </span>
                }
                subtitle={
                  <span className="block truncate">
                    {entryDate(log.date)} · {log.workDescription || '—'}
                  </span>
                }
              />
            ))
          )}
        </Section>

        {!isWorker && (
          <PendingSubmissions className="mx-4 mt-5" initialData={{ projects, workLogs }} />
        )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="container flex-1 px-4 py-8 md:px-6">
        {isWorker && authUser ? (
          <WorkerActionRow userId={authUser.userId} tenantId={authUser.tenantId!} />
        ) : (
          <section className="animate-fade-up grid gap-4 sm:grid-cols-3">
            <StatCard label="Work logs" value={String(totalLogs)} hint={`Last entry ${lastEntry}`} href="/worklogs" />
            <StatCard label="Projects" value={String(projects.length)} href="/projects" />
            <StatCard
              label="Quick start"
              value="New log"
              hint="Record today's work in minutes"
              href="/logs/new"
            />
          </section>
        )}

        <section className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="animate-fade-up min-w-0 lg:col-span-2" style={{ animationDelay: '80ms' }}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold uppercase">Recent work logs</h2>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/worklogs">
                  All logs <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
            {recentLogs.length === 0 ? (
              <div className="rounded-md border border-dashed bg-card p-10 text-center">
                <FileText className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden />
                <p className="mt-3 text-muted-foreground">No work logs yet.</p>
                <Button className="mt-4" asChild>
                  <Link href="/logs/new">
                    <Plus className="mr-2 h-4 w-4" /> Create the first one
                  </Link>
                </Button>
              </div>
            ) : (
              <ul className="divide-y rounded-md border bg-card">
                {recentLogs.map((log) => (
                  <li key={log._id}>
                    <Link
                      href={`/worklogs/${log._id}`}
                      className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-accent/50"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">
                          {projectNames.get(log.project) ?? 'Unknown project'}
                        </p>
                        <p className="truncate text-sm text-muted-foreground">
                          {log.workDescription}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        {log.status && (
                          <span
                            className={`status-badge hidden sm:inline-flex ${
                              FORM_STATUS_CLASSES[log.status as keyof typeof FORM_STATUS_CLASSES] ?? 'status-unknown'
                            }`}
                          >
                            {FORM_STATUS_LABELS[log.status as keyof typeof FORM_STATUS_LABELS] ?? 'N/A'}
                          </span>
                        )}
                        <span className="text-sm tabular-nums text-muted-foreground">
                          {new Date(log.date).toLocaleDateString()}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="animate-fade-up min-w-0 space-y-8" style={{ animationDelay: '160ms' }}>
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold uppercase">Projects</h2>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/projects">
                    All <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              {projects.length === 0 ? (
                <div className="rounded-md border border-dashed bg-card p-8 text-center">
                  <FolderOpen className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden />
                  <p className="mt-3 text-muted-foreground">No projects yet.</p>
                </div>
              ) : (
                <ul className="space-y-2">
                  {projects.slice(0, 5).map((project) => (
                    <li key={project._id}>
                      <Link
                        href={`/projects/${project._id}`}
                        className="block rounded-md border bg-card px-4 py-3 transition-colors hover:bg-accent/50"
                      >
                        <p className="truncate font-medium">{project.name}</p>
                        {project.description && (
                          <p className="truncate text-sm text-muted-foreground">{project.description}</p>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <PendingSubmissions initialData={{ projects, workLogs }} />
          </div>
        </section>
      </main>
    </div>
  )
}
