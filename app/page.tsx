import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { ArrowRight, Blocks, Trophy, Users } from 'lucide-react'

async function getStats() {
  try {
    const [projectsRes, hackathonsRes, buildersRes] = await Promise.all([
      supabase.from('projects').select('*', { count: 'exact', head: true }),
      supabase.from('hackathons').select('*', { count: 'exact', head: true }),
      supabase.from('builders').select('*', { count: 'exact', head: true }),
    ])
    return {
      projects: projectsRes.count ?? 0,
      hackathons: hackathonsRes.count ?? 0,
      builders: buildersRes.count ?? 0,
    }
  } catch {
    return { projects: 0, hackathons: 0, builders: 0 }
  }
}

async function getRecentProjects() {
  try {
    const { data } = await supabase
      .from('projects')
      .select('*, hackathons(name, slug)')
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .limit(6)
    return data ?? []
  } catch {
    return []
  }
}

async function getActiveHackathon() {
  try {
    const { data } = await supabase
      .from('hackathons')
      .select('*')
      .eq('is_active', true)
      .order('start_date', { ascending: false })
      .limit(1)
      .single()
    return data
  } catch {
    return null
  }
}

export default async function HomePage() {
  const [stats, recentProjects, activeHackathon] = await Promise.all([
    getStats(),
    getRecentProjects(),
    getActiveHackathon(),
  ])

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-solana-purple/10 via-transparent to-solana-green/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight">
            The Public Home for{' '}
            <span className="bg-gradient-to-r from-solana-purple to-solana-green bg-clip-text text-transparent">
              Solana Builders
            </span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted max-w-2xl mx-auto">
            Submit your hackathon projects. Get a permanent, shareable project page.
            Build your on-chain builder portfolio.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/hackathons"
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black font-semibold text-sm hover:bg-white/90 transition-colors"
            >
              Browse Projects
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/submit"
              className="flex items-center gap-2 px-6 py-3 rounded-lg border border-card-border text-white font-semibold text-sm hover:border-solana-purple/50 transition-colors"
            >
              Submit Your Project
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-card-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { label: 'Projects Submitted', value: stats.projects, icon: Blocks },
            { label: 'Hackathons', value: stats.hackathons, icon: Trophy },
            { label: 'Builders', value: stats.builders, icon: Users },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon size={24} className="mx-auto mb-2 text-solana-purple" />
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Active Hackathon */}
      {activeHackathon && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-6">Active Hackathon</h2>
            <Link
              href={`/hackathons/${activeHackathon.slug}`}
              className="block rounded-xl border border-card-border bg-card p-6 sm:p-8 hover:border-solana-purple/50 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold">{activeHackathon.name}</h3>
                  <p className="text-muted mt-1">{activeHackathon.description}</p>
                  {activeHackathon.sponsors && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {activeHackathon.sponsors.map((s: string) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded-full bg-solana-purple/20 text-solana-purple text-xs"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="text-right shrink-0">
                  {activeHackathon.prize_pool && (
                    <p className="text-lg font-bold text-solana-green">
                      {activeHackathon.prize_pool}
                    </p>
                  )}
                  <p className="text-sm text-muted mt-1">
                    {activeHackathon.start_date} — {activeHackathon.end_date}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Recent Projects */}
      {recentProjects.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Recent Projects</h2>
              <Link
                href="/hackathons"
                className="text-sm text-muted hover:text-white transition-colors flex items-center gap-1"
              >
                View all <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="rounded-xl border border-card-border bg-card p-5 hover:border-solana-purple/50 hover:-translate-y-0.5 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-lg">{project.project_name}</h3>
                    {project.status === 'winner' && (
                      <span className="shrink-0 px-2 py-0.5 rounded-full bg-gold/20 text-gold text-xs font-semibold">
                        Winner
                      </span>
                    )}
                    {project.status === 'finalist' && (
                      <span className="shrink-0 px-2 py-0.5 rounded-full bg-silver/20 text-silver text-xs font-semibold">
                        Finalist
                      </span>
                    )}
                  </div>
                  <p className="text-muted text-sm mt-2 line-clamp-2">
                    {project.one_liner}
                  </p>
                  {project.hackathons && (
                    <p className="text-xs text-solana-purple mt-3">
                      {project.hackathons.name}
                    </p>
                  )}
                  {project.tech_stack && project.tech_stack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {project.tech_stack.slice(0, 3).map((tag: string) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full bg-white/5 text-muted text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tech_stack.length > 3 && (
                        <span className="px-2 py-0.5 rounded-full bg-white/5 text-muted text-xs">
                          +{project.tech_stack.length - 3} more
                        </span>
                      )}
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
