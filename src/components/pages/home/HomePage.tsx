"use client"
import { useRouter } from 'next/navigation';
import Styles from './_Home.module.scss';
import Link from 'next/link';
import { Play, BookOpenText, Clock, LayoutDashboard, Lock, LockOpen, MoveRight, Server, Crown, BookmarkPlus, Laptop, Route, RefreshCw, Code, CodeXml, Brain, LibraryBig } from 'lucide-react';


const HomePage = () => {

  const router = useRouter();
  return (
    <>
      <div className={Styles.heroContainer}>
        <div className={Styles.hWrapper}>
          <div className={Styles.hContent}>
            <small className={Styles.hBadge}>Free and Pro plans available.</small>
            <h1>Code your future, <br />
              one lesson at a <span>time</span>.
            </h1>
            <p>From your first HTML tag to full-stack APIs — Syntax Seeder gives you structured paths, real projects, and a community that grows with you.</p>
            <div className={Styles.hBtnContainer}>
              <button onClick={() => router.push("courses")}> <Play className={Styles.icon} />Start learning free</button>
              <button onClick={() => router.push("pricing")}><Crown className={Styles.icon} />See Pro pricing</button>
            </div>
            <p>Already a member? <Link href="sign-in">Log in to continue</Link></p>
            <div className={Styles.hStats}>
              <div className={Styles.statItem}><span className={Styles.statNum}>12,400+</span><span className={Styles.statLabel}>Active learners</span></div>
              <div className={Styles.statItem}><span className={Styles.statNum}>247</span><span className={Styles.statLabel}>Total lessons</span></div>
              <div className={Styles.statItem}><span className={Styles.statNum}>168 hrs</span><span className={Styles.statLabel}>Of content</span></div>
              <div className={Styles.statItem}><span className={Styles.statNum}>Free + Pro</span><span className={Styles.statLabel}>Plan options</span></div>
            </div>

          </div>
        </div>
        <div className={Styles.trustStrip}>
          <div className={Styles.trustItem}><BookmarkPlus className={Styles.icon} />Certificate on completion</div>
          <div className={Styles.trustItem}><Laptop className={Styles.icon} />Learn at your own pace</div>
          <div className={Styles.trustItem}><Route className={Styles.icon} />Track your progress</div>
          <div className={Styles.trustItem}><RefreshCw className={Styles.icon} />Content updated regularly</div>
          <div className={Styles.trustItem}><Crown className={Styles.icon} />Pro plan available</div>
        </div>

      </div>
      <div className={Styles.section}>

        <div className={Styles.secLabel}>Browse by track</div>
        <div className={Styles.secTitle}>Pick your learning path</div>
        <p className={Styles.secSub}>Free lessons to get started. Unlock the full track with Pro.</p>
        <div className={Styles.catGrid}>
          <div className={`${Styles.catCard} ${Styles.catCardFe}`}>
            <div className={`${Styles.catIcon}`}><LayoutDashboard className={Styles.icon} /></div>
            <div className={Styles.catTitle}>Frontend development</div>
            <p className={Styles.catDesc}>HTML, CSS, JavaScript, React, TypeScript, SASS and more.</p>
            <div className={Styles.catMeta}><span className={`${Styles.metaPill}`}><BookOpenText className={Styles.icon} />102 lessons</span><span className={`${Styles.metaPill} ${Styles.pill}`}><Clock className={Styles.icon} />48 hrs</span></div>
            <div className={Styles.lpRow}><span>Introduction to HTML</span><span className={Styles.lpFree}>Free</span></div>
            <div className={Styles.lpRow}><span>CSS Flexbox mastery</span><span className={Styles.lpFree}>Free</span></div>
            <div className={Styles.lpRow}><span>JavaScript async/await</span><span className={Styles.lpLock}><Lock className={Styles.lpLockIcon} />Pro</span></div>
            <div className={Styles.catLink}><Link href={"courses"}><MoveRight className={Styles.icon} /></Link></div>
          </div>
          <div className={`${Styles.catCard} ${Styles.catCardBe}`}>
            <div className={`${Styles.catIcon}`}><Server className={Styles.icon} /></div>
            <div className={Styles.catTitle}>Backend development</div>
            <p className={Styles.catDesc}>Node.js, Express, MongoDB, REST APIs and authentication.</p>
            <div className={Styles.catMeta}><span className={`${Styles.metaPill}`}><BookOpenText className={Styles.icon} />145 lessons</span><span className={`${Styles.metaPill} ${Styles.pill}`}><Clock className={Styles.icon} />120 hrs</span></div>
            <div className={Styles.lpRow}><span>Node.js fundamentals</span><span className={Styles.lpFree}>Free</span></div>
            <div className={Styles.lpRow}><span>Building REST APIs</span><span className={Styles.lpFree}>Free</span></div>
            <div className={Styles.lpRow}><span>MongoDB aggregation</span><span className={Styles.lpLock}><Lock className={Styles.lpLockIcon} />Pro</span></div>
            <div className={Styles.catLink}><Link href={"courses"}><MoveRight className={Styles.icon} /></Link></div>
          </div>
        </div>
      </div>
      <div className={Styles.section}>
        <div className={Styles.secLabel}>Why us</div>
        <div className={Styles.secTitle}>Built differently</div>
        <p className={Styles.secSub}>Every lesson is structured for understanding — not just watching.</p>
        <div className={Styles.whyGrid}>
          <div className={Styles.whyCard}><div className={Styles.whyIcon}><CodeXml className={Styles.icon} /></div><div className={Styles.whyTitle}>Code-first lessons</div><p className={Styles.whyDesc}>Every concept has a real working example you can run yourself.</p></div>
          <div className={Styles.whyCard}><div className={Styles.whyIcon}><Brain className={Styles.icon} /></div><div className={Styles.whyTitle}>Quizzes per topic</div><p className={Styles.whyDesc}>Mini quizzes after each lesson lock in what you've learned.</p></div>
          <div className={Styles.whyCard}><div className={Styles.whyIcon}><LibraryBig className={Styles.icon} /></div><div className={Styles.whyTitle}>Three skill levels</div><p className={Styles.whyDesc}>Beginner, Intermediate, and Advanced — no gaps, no rushing.</p></div>
          <div className={`${Styles.whyCard} ${Styles.whyCardH}`} ><span>New</span><div className={Styles.whyIcon}><Route className={Styles.icon} /></div><div className={Styles.whyTitle}>Progress tracking</div><p className={Styles.whyDesc}>Sign up free and your progress is saved automatically.</p></div>
          <div className={`${Styles.whyCard} ${Styles.whyCardH}`} ><span>Pro</span><div className={Styles.whyIcon}><Crown className={Styles.icon} /></div><div className={Styles.whyTitle}>Pro membership</div><p className={Styles.whyDesc}>Unlock all content, projects, and certificates with Pro.</p></div>
          <div className={Styles.whyCard}><div className={Styles.whyIcon}><BookmarkPlus className={Styles.icon} /></div><div className={Styles.whyTitle}>Completion certificate</div><p className={Styles.whyDesc}>Finish a track, earn a verifiable certificate to share.</p></div>
        </div>

      </div>
      <div className={Styles.bottomBanner}>
        <h2>Start free, go Pro when you're ready.</h2>
        <p>Free lessons to get started. Upgrade to Pro for the full experience.</p>
        <div className={Styles.bbBtnContainer}>
          <button>Start for free</button>
          <button><Crown className={Styles.icon}/>See Pro pricing</button>
        </div>
      </div>
    </>
  )
}

export default HomePage;