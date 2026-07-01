'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  GitMerge,
  Trophy,
  Shield,
  Users,
  ArrowRight,
  Github,
  Zap,
  Target,
} from 'lucide-react'
import AuthStatus from '@/components/auth/AuthStatus'
import { account } from '@/lib/appwrite'

const featureCards = [
  {
    title: 'Contributor Portal',
    icon: Trophy,
    accent: '#F0883E',
    bullets: [
      'Gamified dashboard with XP & levels',
      'Curated issues tuned to your skill',
      'Streaks, badges and daily quests',
    ],
    copy: 'Work through issues like a game. Earn XP, climb levels and unlock badges, all from real open-source work.',
  },
  {
    title: 'Maintainer Hub',
    icon: Shield,
    accent: '#5FB3A1',
    bullets: [
      'AI-assisted triage & labeling',
      'Team workload & availability',
      'Repo health + PR merge velocity',
    ],
    copy: 'The layer GitHub never built. Keep your repo healthy, your team balanced, and your triage queue cold.',
  },
  {
    title: 'Community',
    icon: Users,
    accent: '#E3B341',
    bullets: [
      'Skill-based guilds & challenges',
      'Mentor pairings that actually match',
      'Leaderboards that celebrate craft',
    ],
    copy: 'Find your crew. Join guilds by language or stack, pair with mentors, and ship together.',
  },
]

const REPO_URL = 'https://github.com/nextgendev2029/MergeShip'

// Illustrative rows for the hero preview card.
const previewIssues = [
  { title: 'Fix typo in contributing guide',       repo: 'docs/CONTRIBUTING.md', level: 'Easy',   badge: 'badge-easy',   xp: 50 },
  { title: 'Add pagination to the issues endpoint', repo: 'api/issues',           level: 'Medium', badge: 'badge-medium', xp: 150 },
  { title: 'Debounce search input on explorer',    repo: 'web/explorer',         level: 'Easy',   badge: 'badge-easy',   xp: 75 },
  { title: 'Race condition in webhook retries',    repo: 'core/webhooks',        level: 'Hard',   badge: 'badge-hard',   xp: 400 },
]

const stats = [
  { value: '2,500+', label: 'Contributors' },
  { value: '150+',   label: 'Repositories' },
  { value: '50,000+', label: 'Issues Solved' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function LandingPage() {
  const router = useRouter()
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)

  // Protected route: Redirect logged-in users to dashboard
  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const user = await account.get()
        if (user && mounted) {
          // User is logged in, redirect to dashboard
          router.push('/dashboard')
        }
      } catch (error) {
        // User not logged in, stay on landing page
      } finally {
        if (mounted) {
          setIsCheckingAuth(false)
        }
      }
    })()
    return () => { mounted = false }
  }, [router])

  // Show loading while checking auth
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0E0E0D]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#F0883E] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[14px] text-[#8E8B82]">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* ---------- NAV ---------- */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[rgba(14,14,13,0.85)] border-b border-[rgba(255,255,255,0.05)]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#F0883E] flex items-center justify-center">
              <GitMerge className="h-5 w-5 text-[#121211]" strokeWidth={2.5} />
            </div>
            <span
              className="font-bold text-[#EDEBE4] text-lg"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              MergeShip
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm text-[#A5A299]">
            <a href="#features" className="hover:text-[#EDEBE4] transition-colors">Features</a>
            <a href="#stats" className="hover:text-[#EDEBE4] transition-colors">Impact</a>
            <Link href="/dashboard" className="hover:text-[#EDEBE4] transition-colors">Contributor</Link>
            <Link href="/maintainer" className="hover:text-[#EDEBE4] transition-colors">Maintainer</Link>
          </nav>
          <div>
            <AuthStatus variant="secondary" redirectPath="/onboarding" />
          </div>
        </div>
      </header>

      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden border-b border-[rgba(255,255,255,0.06)]">
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 hero-bg" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.18em] uppercase text-[#F0883E] mb-6"
            >
              <span className="w-6 h-px bg-[#F0883E]" />
              Open source, leveled up
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight text-[#EDEBE4]"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Level Up Your <br className="hidden md:block" />
              <span className="gradient-text">Open Source Journey</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 max-w-xl text-lg text-[#A5A299] leading-relaxed"
            >
              MergeShip turns open source into a skill-building RPG. Curated issues,
              XP and achievements for contributors. AI-assisted triage and analytics
              for maintainers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9 flex items-center gap-3 flex-wrap"
            >
              <Link href="/onboarding" className="btn-primary text-sm">
                Start Your Journey
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                <Github className="h-4 w-4" />
                View on GitHub
              </a>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-[13px] text-[#A5A299]"
            >
              {[
                { icon: Zap, label: 'Daily quests' },
                { icon: Target, label: 'AI-matched issues' },
                { icon: Trophy, label: 'XP & badges' },
              ].map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <item.icon className="h-4 w-4 text-[#6E6B63]" />
                  {item.label}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* product preview: what a contributor's queue looks like */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="hidden lg:block"
            aria-hidden="true"
          >
            <div className="rounded-xl border border-[rgba(255,255,255,0.1)] bg-[#121211] overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[rgba(255,255,255,0.08)]">
                <div className="flex items-center gap-2 text-[13px] font-semibold text-[#EDEBE4]">
                  <GitMerge className="h-4 w-4 text-[#F0883E]" />
                  Your queue
                </div>
                <span className="level-badge">L2 · Intermediate</span>
              </div>

              <div className="px-5 py-4 border-b border-[rgba(255,255,255,0.08)]">
                <div className="flex items-center justify-between text-[12px] text-[#A5A299] mb-2">
                  <span>2,840 XP</span>
                  <span>5,000 XP to L3</span>
                </div>
                <div className="xp-bar"><div className="xp-bar-fill" style={{ width: '57%' }} /></div>
              </div>

              <ul>
                {previewIssues.map((issue, i) => (
                  <li
                    key={issue.title}
                    className={`flex items-center gap-4 px-5 py-3.5 ${i !== 0 ? 'border-t border-[rgba(255,255,255,0.06)]' : ''}`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-[14px] text-[#EDEBE4] truncate">{issue.title}</div>
                      <div className="text-[12px] text-[#6E6B63] mt-0.5 font-mono">{issue.repo}</div>
                    </div>
                    <span className={`${issue.badge} text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded`}>
                      {issue.level}
                    </span>
                    <span className="text-[12px] font-semibold text-[#A5A299] w-14 text-right tabular-nums">
                      +{issue.xp} XP
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------- FEATURES ---------- */}
      <section id="features" className="relative py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-3xl mb-16">
            <div className="text-[12px] uppercase tracking-[0.18em] font-semibold text-[#F0883E] mb-4">
              The layer GitHub never built
            </div>
            <h2
              className="text-4xl md:text-5xl font-extrabold text-[#EDEBE4]"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Two sides of the same mission.
            </h2>
            <p className="mt-4 text-lg text-[#A5A299]">
              Whether you&apos;re shipping your first PR or maintaining a top-tier
              repo, MergeShip gives you the tools, the feedback loop, and the
              community to go further.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {featureCards.map((card) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.title}
                  variants={fadeUp}
                  className="glass-card transition-card p-8 group"
                >
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center mb-6"
                    style={{ background: `${card.accent}1A`, color: card.accent }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3
                    className="text-2xl font-bold text-[#EDEBE4] mb-3"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-[15px] text-[#A5A299] leading-relaxed mb-6">
                    {card.copy}
                  </p>
                  <ul className="space-y-2">
                    {card.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-[13px] text-[#A5A299]"
                      >
                        <span
                          className="mt-1 inline-block w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: card.accent }}
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* ---------- STATS ---------- */}
      <section id="stats" className="relative py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="glass-card p-10 md:p-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
              {stats.map((s, i) => (
                <div key={s.label} className={i !== 0 ? 'md:pl-10 md:border-l md:border-[rgba(255,255,255,0.08)]' : ''}>
                  <div className="stat-number text-5xl md:text-6xl">
                    {s.value}
                  </div>
                  <div className="mt-3 text-[13px] uppercase tracking-[0.2em] font-semibold text-[#A5A299]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="relative py-28 border-t border-[rgba(255,255,255,0.06)]">
        <div className="relative max-w-4xl mx-auto px-6 md:px-10 text-center">
          <h2
            className="text-4xl md:text-5xl font-extrabold text-[#EDEBE4]"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Ready to <span className="gradient-text">ship your first quest</span>?
          </h2>
          <p className="mt-5 text-lg text-[#A5A299] max-w-xl mx-auto">
            Connect your GitHub, pick a repo, and we&apos;ll match you to issues
            perfectly scoped to your level. Your journey starts in 30 seconds.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
            <Link href="/onboarding" className="btn-primary">
              Start Your Journey
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/maintainer" className="btn-secondary">
              <Shield className="h-4 w-4" />
              I&apos;m a Maintainer
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="border-t border-[rgba(255,255,255,0.05)] py-10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#F0883E] flex items-center justify-center">
              <GitMerge className="h-4 w-4 text-[#121211]" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-[#EDEBE4]" style={{ fontFamily: 'Outfit, sans-serif' }}>
              MergeShip
            </span>
          </div>
          <div className="flex items-center gap-6 text-[13px] text-[#A5A299]">
            <a href="#features" className="hover:text-[#EDEBE4]">Features</a>
            <a href="#stats" className="hover:text-[#EDEBE4]">Impact</a>
            <Link href="/onboarding" className="hover:text-[#EDEBE4]">Get Started</Link>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#EDEBE4]">GitHub</a>
          </div>
          <div className="text-[12px] text-[#6E6B63]">
            © {new Date().getFullYear()} MergeShip. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
