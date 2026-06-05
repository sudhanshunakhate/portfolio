import { motion } from 'framer-motion'
import { Star, GitFork, GitBranch, Code2, GitPullRequest, CircleDot, ExternalLink, Github } from 'lucide-react'
import { CONFIG } from '../../data/config'
import { useGitHub, useScrollReveal } from '../../hooks'

const LANG_COLORS = {
  JavaScript: '#F7DF1E', TypeScript: '#3178C6', Python: '#3776AB',
  Java: '#ED8B00', HTML: '#E34F26', CSS: '#1572B6',
}

const SHOWCASE = CONFIG.githubShowcase

function useDisplayGitHub() {
  const { repos, loading, stats } = useGitHub(CONFIG.githubUsername)
  const isEmpty = !loading && repos.length === 0

  if (isEmpty) {
    return {
      loading: false,
      repos: SHOWCASE.repos,
      stats: {
        stars: SHOWCASE.stats.stars,
        forks: SHOWCASE.stats.forks,
        langs: SHOWCASE.langs,
      },
      profile: SHOWCASE.profile,
      isShowcase: true,
    }
  }

  const langEntries = Object.entries(stats.langs)
  return {
    loading,
    repos: repos.length ? repos : SHOWCASE.repos,
    stats: {
      stars: stats.stars || SHOWCASE.stats.stars,
      forks: stats.forks || SHOWCASE.stats.forks,
      langs: langEntries.length ? stats.langs : SHOWCASE.langs,
    },
    profile: SHOWCASE.profile,
    isShowcase: isEmpty,
  }
}

function LangBar({ name, count, total, color }) {
  const pct = Math.round((count / total) * 100)
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: color || '#888' }} />
          <span className="font-body text-sm text-text-secondary">{name}</span>
        </div>
        <span className="font-mono text-xs text-text-muted">{pct}%</span>
      </div>
      <div className="h-1 bg-bg-primary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          className="h-full rounded-full"
          style={{ background: color || '#2563EB' }}
        />
      </div>
    </div>
  )
}

/** GitHub-readme-stats style profile card */
function ProfileStatsCard({ username, profile, visible }) {
  const items = [
    { label: 'Total Stars',     value: profile.totalStars,          icon: Star },
    { label: 'Total Commits',   value: profile.totalContributions,  icon: GitBranch },
    { label: 'Total PRs',       value: profile.totalPRs,            icon: GitPullRequest },
    { label: 'Total Issues',    value: profile.totalIssues,         icon: CircleDot },
    { label: 'Contributed To',  value: profile.contributedTo,       icon: Github },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 }}
      className="glass-card p-5 h-full border-brand-blue/20"
    >
      <div className="flex items-center gap-2 mb-5 pb-4 border-b border-border-subtle">
        <Github size={18} className="text-text-primary" />
        <span className="font-mono text-sm font-bold text-brand-blue">{username}</span>
        <span className="text-text-muted text-xs font-mono ml-auto">GitHub Stats</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {items.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-text-muted">
              <Icon size={14} className="text-brand-emerald" />
              <span className="font-mono text-[10px] uppercase tracking-wide">{label}</span>
            </div>
            <span className="font-display font-bold text-xl text-text-primary">{value}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

/** GitHub streak-style card */
function StreakCard({ profile, visible }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.2 }}
      className="glass-card p-5 h-full border-brand-emerald/20"
    >
      <p className="font-mono text-xs text-text-muted uppercase tracking-widest mb-4">Contribution Streak</p>
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="text-center p-4 rounded-xl bg-brand-blue/10 border border-brand-blue/20">
          <p className="font-display font-extrabold text-3xl text-brand-blue">{profile.currentStreak}</p>
          <p className="text-text-muted text-xs font-mono mt-1">Current Streak</p>
        </div>
        <div className="text-center p-4 rounded-xl bg-brand-emerald/10 border border-brand-emerald/20">
          <p className="font-display font-extrabold text-3xl text-brand-emerald">{profile.longestStreak}</p>
          <p className="text-text-muted text-xs font-mono mt-1">Longest Streak</p>
        </div>
      </div>
      <ContributionHeatmap />
      <p className="text-text-muted text-[10px] font-mono mt-3 text-center">
        {profile.totalContributions} contributions in the last year
      </p>
    </motion.div>
  )
}

/** CSS contribution grid — GitHub heatmap style */
function ContributionHeatmap() {
  const levels = [0, 1, 2, 3, 4]
  const cells = Array.from({ length: 52 * 7 }, (_, i) => {
    const seed = (i * 17 + 31) % 100
    if (seed < 35) return 0
    if (seed < 55) return 1
    if (seed < 72) return 2
    if (seed < 88) return 3
    return 4
  })

  const colors = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353']

  return (
    <div className="overflow-x-auto">
      <div
        className="grid gap-[3px] min-w-[280px]"
        style={{ gridTemplateColumns: 'repeat(52, minmax(0, 1fr))' }}
      >
        {cells.map((level, i) => (
          <div
            key={i}
            className="aspect-square rounded-[2px]"
            style={{ background: colors[level] }}
          />
        ))}
      </div>
      <div className="flex items-center justify-end gap-1 mt-2">
        <span className="text-[9px] text-text-muted font-mono mr-1">Less</span>
        {levels.map(l => (
          <div key={l} className="w-2.5 h-2.5 rounded-[2px]" style={{ background: colors[l] }} />
        ))}
        <span className="text-[9px] text-text-muted font-mono ml-1">More</span>
      </div>
    </div>
  )
}

export default function GitHubStats() {
  const { repos, loading, stats, profile, isShowcase } = useDisplayGitHub()
  const [ref, visible] = useScrollReveal()
  const username = CONFIG.githubUsername

  const langEntries = Object.entries(stats.langs)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)
  const totalLangs = langEntries.reduce((s, [, v]) => s + v, 0)

  return (
    <section id="github" className="py-28 relative">
      <div className="blob w-72 h-72 bg-brand-emerald/10 top-1/4 -left-36" />

      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-14">
            <p className="text-brand-emerald font-mono text-sm font-medium mb-2 tracking-widest uppercase">Open Source</p>
            <h2 className="section-heading">
              GitHub <span className="gradient-text">Activity</span>
            </h2>
            {isShowcase && (
              <p className="text-text-muted text-xs font-mono mt-2">
                Developer activity overview · updates when repos are published
              </p>
            )}
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-10">
            <ProfileStatsCard username={username} profile={profile} visible={visible} />
            <StreakCard profile={profile} visible={visible} />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="grid grid-cols-2 gap-4 lg:col-span-1 content-start">
              {[
                { icon: <Star size={20} />,      label: 'Total Stars',  value: stats.stars, color: '#F97316' },
                { icon: <GitFork size={20} />,   label: 'Total Forks',  value: stats.forks, color: '#EC4899' },
                { icon: <GitBranch size={20} />, label: 'Public Repos', value: repos.length, color: '#2563EB' },
                { icon: <Code2 size={20} />,     label: 'Languages',    value: langEntries.length, color: '#10B981' },
              ].map(s => (
                <div key={s.label} className="glass-card p-4 flex flex-col gap-2">
                  <div className="p-2 rounded-lg w-fit" style={{ background: `${s.color}20`, color: s.color }}>
                    {s.icon}
                  </div>
                  <div>
                    <p className="font-display font-bold text-2xl text-text-primary">{s.value}</p>
                    <p className="text-text-muted font-body text-xs">{s.label}</p>
                  </div>
                </div>
              ))}

              <div className="col-span-2 glass-card p-5">
                <p className="font-display font-semibold text-text-primary mb-4 text-sm">Languages Used</p>
                <div className="flex flex-col gap-3">
                  {langEntries.map(([lang, count]) => (
                    <LangBar key={lang} name={lang} count={count} total={totalLangs} color={LANG_COLORS[lang]} />
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="flex flex-col gap-3">
                {repos.slice(0, 8).map((repo, i) => (
                  <motion.a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 20 }}
                    animate={visible ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.07 }}
                    className="glass-card p-4 flex items-start justify-between gap-4 hover:border-border-glow group transition-all duration-200"
                  >
                    <div className="flex flex-col gap-1 flex-1 min-w-0">
                      <p className="font-display font-semibold text-sm text-text-primary group-hover:text-brand-blue transition-colors truncate">
                        {repo.name}
                      </p>
                      {repo.description && (
                        <p className="text-text-muted font-body text-xs leading-relaxed line-clamp-2">
                          {repo.description}
                        </p>
                      )}
                      <div className="flex items-center gap-3 mt-1">
                        {repo.language && (
                          <span className="flex items-center gap-1 text-xs font-mono text-text-muted">
                            <span className="w-2 h-2 rounded-full" style={{ background: LANG_COLORS[repo.language] || '#888' }} />
                            {repo.language}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-xs font-mono text-text-muted">
                          <Star size={11} /> {repo.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-mono text-text-muted">
                          <GitFork size={11} /> {repo.forks_count}
                        </span>
                      </div>
                    </div>
                    <ExternalLink size={14} className="text-text-muted group-hover:text-brand-emerald flex-shrink-0 mt-1 transition-colors" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-10">
            <a
              href={CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-text-secondary hover:text-brand-emerald font-mono text-sm border border-border-subtle hover:border-brand-emerald/50 px-6 py-3 rounded-xl transition-all duration-300"
            >
              View Full GitHub Profile
              <ExternalLink size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
