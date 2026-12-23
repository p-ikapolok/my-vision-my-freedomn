import { useState } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Heart,
  Laptop,
  Lightbulb,
  LockKeyhole,
  Menu,
  MoveUpRight,
  Sparkles,
  Target,
  Wallet,
  X,
  Zap,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

type Vision = {
  id: number
  number: string
  category: string
  title: string
  subtitle: string
  description: string
  goal: string
  image: string
  icon: LucideIcon
  accent: string
}

const visions: Vision[] = [
  {
    id: 1,
    number: '01',
    category: 'FREEDOM & MOBILITY',
    title: 'The Freedom to Move.',
    subtitle: 'My independence starts here.',
    description:
      'I want to experience the world beyond my limitations. To move freely, explore places, pursue opportunities and live a life where mobility is no longer a barrier.',
    goal:
      'Find a modern electric wheelchair that gives me independence, confidence and the freedom to go after everything I want.',
    image:
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1400&q=85',
    icon: Heart,
    accent: 'from-blue-500 to-cyan-400',
  },
  {
    id: 2,
    number: '02',
    category: 'CAREER & TECHNOLOGY',
    title: 'Build. Create. Become.',
    subtitle: 'Turning ideas into reality.',
    description:
      'I see myself becoming a skilled frontend developer, creating meaningful digital experiences and building technology that solves real problems.',
    goal:
      'Improve my development skills, build an impressive portfolio and become a developer whose work speaks for itself.',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=85',
    icon: Laptop,
    accent: 'from-violet-500 to-blue-500',
  },
  {
    id: 3,
    number: '03',
    category: 'ENTREPRENEURSHIP',
    title: 'An Idea Becomes a Business.',
    subtitle: 'Build something that matters.',
    description:
      'I want to finish my learning platform, launch it to the world and create a product that genuinely helps people learn and grow.',
    goal:
      'Launch my learning platform and work towards 10,000 paying users.',
    image:
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85',
    icon: Lightbulb,
    accent: 'from-fuchsia-500 to-violet-500',
  },
  {
    id: 4,
    number: '04',
    category: 'FINANCIAL INDEPENDENCE',
    title: 'I Choose Independence.',
    subtitle: 'Freedom through financial stability.',
    description:
      'I want to earn enough to take care of my needs, afford my medication, finance my projects and make decisions without constantly depending on others.',
    goal:
      'Build sustainable income, manage money wisely and create financial security.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85',
    icon: Wallet,
    accent: 'from-emerald-400 to-cyan-500',
  },
  {
    id: 5,
    number: '05',
    category: 'COMMUNITY IMPACT',
    title: 'Build a Place for Dreams.',
    subtitle: 'My success must mean something.',
    description:
      'One day, I want to create a free and safe innovation centre where young people can discover their talents, explore technology, art, music and different careers.',
    goal:
      'Create a youth innovation centre that gives the next generation opportunities to discover what they are capable of.',
    image:
      'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1400&q=85',
    icon: Sparkles,
    accent: 'from-amber-400 to-orange-500',
  },
  {
    id: 6,
    number: '06',
    category: 'CONNECTIONS & COLLABORATION',
    title: 'The Right People.',
    subtitle: 'Great things are built together.',
    description:
      'I want to meet people who challenge my thinking, open doors, share knowledge and believe in building meaningful things together.',
    goal:
      'Build genuine professional relationships with developers, mentors, investors and entrepreneurs.',
    image:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85',
    icon: Target,
    accent: 'from-blue-500 to-purple-500',
  },
]

function App() {
  const [entered, setEntered] = useState(false)
  const [selectedVision, setSelectedVision] = useState<Vision | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  const enterWebsite = () => {
    setEntered(true)
    setTimeout(() => {
      document.getElementById('journey')?.scrollIntoView({
        behavior: 'smooth',
      })
    }, 150)
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    })
    setMenuOpen(false)
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#050510] text-white">
      <motion.div
        style={{ width: progressWidth }}
        className="fixed left-0 top-0 z-[100] h-[3px] bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
      />

      {/* NAVIGATION */}
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.06] bg-[#050510]/70 px-5 py-5 backdrop-blur-xl md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <button
            onClick={() => scrollTo('home')}
            className="text-sm font-black tracking-[0.2em]"
          >
            <span className="text-white">MY VISION</span>
            <span className="text-violet-400">.</span>
          </button>

          <div className="hidden items-center gap-9 text-xs font-medium tracking-widest text-gray-400 md:flex">
            <button onClick={() => scrollTo('journey')} className="transition hover:text-white">
              THE JOURNEY
            </button>
            <button onClick={() => scrollTo('visions')} className="transition hover:text-white">
              MY VISIONS
            </button>
            <button onClick={() => scrollTo('promise')} className="transition hover:text-white">
              MY PROMISE
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-white/10 p-2 md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="hidden items-center gap-2 text-xs font-bold tracking-widest text-violet-300 md:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-violet-400" />
            2027
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden md:hidden"
            >
              <div className="flex flex-col gap-5 py-6 text-sm tracking-widest text-gray-300">
                <button onClick={() => scrollTo('journey')}>THE JOURNEY</button>
                <button onClick={() => scrollTo('visions')}>MY VISIONS</button>
                <button onClick={() => scrollTo('promise')}>MY PROMISE</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO / OPENING */}
      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(88,65,190,0.20),transparent_60%)]" />

        <div className="absolute left-[-150px] top-[20%] h-[350px] w-[350px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-[-100px] right-[-100px] h-[400px] w-[400px] rounded-full bg-violet-600/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-violet-400/20 bg-violet-400/[0.06] px-5 py-3 text-[10px] font-bold tracking-[0.3em] text-violet-300 md:text-xs"
          >
            <Zap size={14} />
            A NEW CHAPTER BEGINS
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl font-black leading-[1.1] tracking-tight sm:text-6xl md:text-8xl lg:text-9xl"
          >
            MY VISION.
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              MY FREEDOM.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-gray-400 md:text-lg"
          >
            2027 — The year I reclaim my life, build my future
            and create a legacy that outlives me.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-12"
          >
            <button
              onClick={enterWebsite}
              className="group inline-flex items-center gap-4 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-9 py-5 text-xs font-black tracking-[0.2em] shadow-[0_0_45px_rgba(103,80,255,0.25)] transition duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(103,80,255,0.45)]"
            >
              ENTER MY 2027
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-20 flex flex-col items-center gap-3 text-[9px] tracking-[0.3em] text-gray-600"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={16} />
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-8 hidden text-[9px] tracking-[0.3em] text-gray-700 md:block">
          PERSONAL VISION BOARD / 001
        </div>

        <div className="absolute bottom-10 right-8 hidden text-[9px] tracking-[0.3em] text-gray-700 md:block">
          DESIGNED FOR THE FUTURE
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="journey" className="relative px-6 py-32 md:px-12 md:py-44">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold tracking-[0.35em] text-violet-400">
              THE JOURNEY / 2027
            </span>

            <h2 className="mt-8 max-w-4xl text-4xl font-bold leading-tight md:text-7xl">
              I am not waiting for life to happen.
              <span className="text-gray-600">
                {' '}I am building the life I want.
              </span>
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
              Every dream here represents something bigger than a goal.
              It represents freedom, opportunity, independence and the person
              I am determined to become.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SIX VISION EXPERIENCES */}
      <section className="px-5 pb-32 md:px-12">
        <div className="mx-auto max-w-7xl">
          {visions.map((vision, index) => {
            const Icon = vision.icon
            const reverse = index % 2 !== 0

            return (
              <motion.article
                key={vision.id}
                initial={{ opacity: 0, y: 65 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
                className={`mb-28 grid items-center gap-10 md:grid-cols-2 md:gap-20 ${
                  reverse ? 'md:[&>div:first-child]:order-2' : ''
                }`}
              >
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#050510]/80 via-transparent to-transparent" />

                  <img
                    src={vision.image}
                    alt={vision.category}
                    loading="lazy"
                    className="h-[350px] w-full object-cover transition duration-700 group-hover:scale-105 md:h-[520px]"
                  />

                  <div className="absolute bottom-6 left-6 z-20">
                    <span className="rounded-full border border-white/20 bg-black/40 px-4 py-2 text-[10px] font-bold tracking-[0.2em] backdrop-blur-md">
                      VISION {vision.number}
                    </span>
                  </div>

                  <div className="absolute right-6 top-6 z-20 rounded-full border border-white/20 bg-black/30 p-3 backdrop-blur-md">
                    <Icon size={20} />
                  </div>
                </div>

                <div className="py-5">
                  <span className="text-[10px] font-bold tracking-[0.3em] text-violet-400">
                    {vision.number} / {vision.category}
                  </span>

                  <h3 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
                    {vision.title}
                  </h3>

                  <p className="mt-5 text-lg font-medium text-gray-300">
                    {vision.subtitle}
                  </p>

                  <p className="mt-6 text-sm leading-8 text-gray-500 md:text-base">
                    {vision.description}
                  </p>

                  <div className="mt-8 border-l-2 border-violet-500 pl-5">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-violet-400">
                      THE GOAL
                    </p>
                    <p className="mt-3 text-sm leading-7 text-gray-300">
                      {vision.goal}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedVision(vision)}
                    className="group mt-9 inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-white"
                  >
                    EXPLORE THIS VISION
                    <ArrowUpRight
                      size={17}
                      className="text-violet-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </motion.article>
            )
          })}
        </div>
      </section>

      {/* INTERACTIVE VISION WALL */}
      <section id="visions" className="relative border-y border-white/[0.06] bg-[#090918] px-5 py-28 md:px-12 md:py-36">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(93,65,190,0.12),transparent_60%)]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <span className="text-xs font-bold tracking-[0.3em] text-violet-400">
              THE VISION WALL
            </span>

            <h2 className="mt-6 text-4xl font-bold md:text-7xl">
              Six dreams.
              <span className="text-gray-600"> One future.</span>
            </h2>

            <p className="mt-5 text-sm text-gray-500">
              Drag the cards. Click any card to explore its vision.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visions.map((vision, index) => (
              <motion.button
                key={vision.id}
                drag
                dragSnapToOrigin
                whileHover={{ scale: 1.03, rotate: index % 2 === 0 ? 1 : -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedVision(vision)}
                className="group relative h-[350px] cursor-grab overflow-hidden rounded-2xl border border-white/10 bg-[#111124] text-left active:cursor-grabbing"
              >
                <img
                  src={vision.image}
                  alt={vision.category}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-65 transition duration-700 group-hover:scale-110 group-hover:opacity-90"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-[#050510]/20 to-transparent" />

                <div className="absolute left-6 top-6 flex w-full items-center justify-between pr-12">
                  <span className="text-xs font-bold tracking-[0.2em] text-white/70">
                    {vision.number}
                  </span>
                  <MoveUpRight size={18} className="text-white/60" />
                </div>

                <div className="absolute bottom-7 left-6 right-6">
                  <p className="text-[9px] font-bold tracking-[0.25em] text-violet-300">
                    {vision.category}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold">
                    {vision.title}
                  </h3>

                  <p className="mt-3 text-xs text-gray-300">
                    {vision.subtitle}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-[10px] font-bold tracking-widest text-white/70 transition group-hover:text-violet-300">
                    EXPLORE VISION <ArrowRight size={14} />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* BIGGEST PRIORITY */}
      <section className="px-6 py-32 md:px-12 md:py-44">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
            <LockKeyhole size={28} />
          </div>

          <span className="text-xs font-bold tracking-[0.3em] text-violet-400">
            THE MOST IMPORTANT MILESTONE
          </span>

          <h2 className="mt-8 text-4xl font-bold leading-tight md:text-7xl">
            Freedom comes first.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            My biggest mission is to find the right mobility device.
            Because independence changes everything. It opens the door
            to work, opportunities, relationships, experiences and the
            ability to build the future I imagine.
          </p>

          <div className="mt-12 inline-flex items-center gap-3 rounded-full border border-violet-400/20 bg-violet-400/[0.06] px-6 py-4 text-xs font-bold tracking-widest text-violet-200">
            <Heart size={16} />
            MY FIRST BIG WIN OF 2027
          </div>
        </div>
      </section>

      {/* FINAL PROMISE */}
      <section
        id="promise"
        className="relative overflow-hidden border-t border-white/[0.06] px-6 py-36 text-center md:py-48"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(89,65,190,0.2),transparent_60%)]" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative mx-auto max-w-4xl"
        >
          <span className="text-xs font-bold tracking-[0.35em] text-violet-400">
            A PROMISE TO MYSELF
          </span>

          <h2 className="mt-9 text-4xl font-black leading-tight md:text-7xl">
            I owe myself
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              this future.
            </span>
          </h2>

          <p className="mx-auto mt-9 max-w-2xl text-base leading-9 text-gray-400 md:text-lg">
            I will keep learning. I will keep building. I will keep
            believing in what is possible, even when the journey becomes
            difficult. My circumstances do not get to decide the size
            of my dreams.
          </p>

          <p className="mt-12 text-sm font-bold tracking-[0.25em] text-white">
            THIS IS MY YEAR. THIS IS MY LIFE. THIS IS MY FUTURE.
          </p>

          <button
            onClick={() => scrollTo('home')}
            className="mt-12 inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-xs font-bold tracking-widest transition hover:border-violet-400 hover:bg-violet-500/10"
          >
            BACK TO THE BEGINNING
            <ArrowUpRight size={16} />
          </button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.06] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-[10px] tracking-[0.2em] text-gray-600 md:flex-row">
          <span>MY VISION. MY FREEDOM.</span>
          <span>BUILT WITH PURPOSE. DREAMING WITHOUT LIMITS.</span>
          <span>2027 © MY JOURNEY</span>
        </div>
      </footer>

      {/* VISION DETAIL MODAL */}
      <AnimatePresence>
        {selectedVision && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVision(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="relative my-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#101020] shadow-2xl"
            >
              <button
                onClick={() => setSelectedVision(null)}
                className="absolute right-5 top-5 z-20 rounded-full border border-white/20 bg-black/50 p-3 backdrop-blur-md transition hover:bg-white/20"
                aria-label="Close vision details"
              >
                <X size={18} />
              </button>

              <div className="relative h-64">
                <img
                  src={selectedVision.image}
                  alt={selectedVision.category}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101020] to-transparent" />

                <div className="absolute bottom-5 left-7">
                  <span className="text-[10px] font-bold tracking-[0.25em] text-violet-300">
                    VISION {selectedVision.number}
                  </span>
                </div>
              </div>

              <div className="px-7 pb-9 pt-2 md:px-10">
                <p className="text-[10px] font-bold tracking-[0.25em] text-violet-400">
                  {selectedVision.category}
                </p>

                <h2 className="mt-4 text-3xl font-bold md:text-5xl">
                  {selectedVision.title}
                </h2>

                <p className="mt-4 text-sm leading-8 text-gray-400">
                  {selectedVision.description}
                </p>

                <div className="mt-8 rounded-2xl border border-violet-400/20 bg-violet-500/[0.07] p-6">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-violet-300">
                    MY COMMITMENT
                  </p>
                  <p className="mt-3 text-sm leading-7 text-gray-200">
                    {selectedVision.goal}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedVision(null)}
                  className="mt-8 inline-flex items-center gap-3 text-xs font-bold tracking-widest text-white transition hover:text-violet-300"
                >
                  CLOSE AND CONTINUE
                  <X size={15} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

export default App

Step 2: Important before deployment

Your "package.json" must include these dependencies:

- "framer-motion"
- "lucide-react"
- "tailwindcss"
- "@tailwindcss/vite"

We added these earlier.

Step 3: What I want you to do

1. Open "src/App.tsx" on GitHub.
2. Click the pencil icon.
3. Select all the old code and delete it.
4. Paste the new code.
5. Commit the changes.

Vercel should automatically start deploying your updated website.

One important note: The photos are currently illustrative placeholders. We'll replace them with carefully selected, realistic images that represent your actual six dreams.

Once you've committed this code, tell me whether Vercel deployed successfully. Then we'll refine the visuals and make the opening experience even more immersive.