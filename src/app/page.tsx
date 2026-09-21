import { BiRightArrowAlt } from "react-icons/bi";
import styles from "./page.module.css";
import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import { IoBookOutline } from "react-icons/io5";
import { FaHtml5, FaCss3Alt, FaReact, FaLaptopCode } from "react-icons/fa6";
import { SiJavascript, SiTypescript } from "react-icons/si";
import { LuClock5 } from "react-icons/lu";
import { AiFillThunderbolt } from "react-icons/ai";
import { MdAutoGraph } from "react-icons/md";
import { PiCertificateFill, PiStepsBold } from "react-icons/pi";
import Image from "next/image";

export default async function Home() {

  const user = await getCurrentUser();



  return (
    <div className={styles.homeContainer}>

      <div className={styles.wrapper}>

        <section className={styles.heroSection}>
          <div className={styles.wrapper}>
            <div className={styles.heroContent}>
              <span className={styles.badge}>Learning, reimagined</span>
              <h1>Learn something <span>worth knowing.</span></h1>
              <p className={styles.heroDescription}>A carefully curated learning platform for people who want practical skills, thoughtful instructors, and progress that actually lasts.</p>
              <div className={styles.heroButtons}>
                <button className={styles.heroButton}>Explore courses <BiRightArrowAlt className={styles.icon} /></button>

                <button className={styles.heroButton}>See how it works</button>
              </div>
            </div>

            <div className={styles.heroVisual}>
              {/* <Image
                src="/hero-section.png"
                alt="Hero image"
                width={600}
                height={600}
                style={{ width: "100%", height: "auto" }}
                unoptimized
              /> */}
            </div>
          </div>


        </section>

        <section className={styles.courseSection}>

          <div className={styles.courseContent}>
            <div className={styles.ccWrapper}>
              <span className={styles.badgeWithIcon}><IoBookOutline className={styles.icon} /> Course Library</span>
              <h2>Start with what excites you</h2>
            </div>
            <button>All courses <BiRightArrowAlt className={styles.icon} /></button>

          </div>
          <div className={styles.cardsGrid}>

            <div className={styles.card}>
              <div className={styles.cardVisual}>
                <FaHtml5 className={styles.icon} style={{color:"#E34F26"}}/>
              </div>
              <div className={styles.cardContent}>
                <h3>HTML Fundamentals</h3>
                <p>Learn to structure the web with semantic HTML — from basic tags to forms, tables, and accessible markup.</p>
                <div className={styles.aboutCourse}>
                  <div>
                    <LuClock5 className={styles.icon} />
                    <p>12h</p>
                  </div>
                  <div>
                    <IoBookOutline className={styles.icon} />
                    <p>28 lessons</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardVisual}>
                <FaCss3Alt className={styles.icon} style={{color:"#1572B6"}}/>
              </div>
              <div className={styles.cardContent}>
                <h3>CSS & Modern Styling</h3>
                <p>Master layouts, animations, and responsive design using Flexbox, Grid, and modern CSS techniques.</p>
                <div className={styles.aboutCourse}>
                  <div>
                    <LuClock5 className={styles.icon} />
                    <p>18h</p>
                  </div>
                  <div>
                    <IoBookOutline className={styles.icon} />
                    <p>36 lessons</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardVisual}>
                <SiJavascript className={styles.icon} style={{color:"#F7DF1E"}}/>
              </div>
              <div className={styles.cardContent}>
                <h3>JavaScript Essentials</h3>
                <p>Go from beginner to confident developer — covering variables, functions, async programming, and the DOM.</p>
                <div className={styles.aboutCourse}>
                  <div>
                    <LuClock5 className={styles.icon} />
                    <p>32h</p>
                  </div>
                  <div>
                    <IoBookOutline className={styles.icon} />
                    <p>64 lessons</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardVisual}>
                <FaReact className={styles.icon} style={{color:"#61DAFB"}}/>
              </div>
              <div className={styles.cardContent}>
                <h3>React for Builders</h3>
                <p>Build dynamic, component-driven UIs with React — hooks, state management, routing, and real-world patterns.</p>
                <div className={styles.aboutCourse}>
                  <div>
                    <LuClock5 className={styles.icon} />
                    <p>28h</p>
                  </div>
                  <div>
                    <IoBookOutline className={styles.icon} />
                    <p>52 lessons</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardVisual}>
                <SiTypescript className={styles.icon} style={{color:"#3178C6"}}/>
              </div>
              <div className={styles.cardContent}>
                <h3>TypeScript in Practice</h3>
                <p>Add type safety and confidence to your JavaScript — generics, interfaces, utility types, and real project usage.</p>
                <div className={styles.aboutCourse}>
                  <div>
                    <LuClock5 className={styles.icon} />
                    <p>22h</p>
                  </div>
                  <div>
                    <IoBookOutline className={styles.icon} />
                    <p>44 lessons</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </section>

        <section className={styles.platformSection}>
          <div className={styles.wrapper}>
            <div className={styles.lCourseContent}>
              <span className={styles.badgeWithIcon}><AiFillThunderbolt className={styles.icon} /> Platform Features</span>
              <h2>Learning designed around real progress.</h2>
              <p>No endless video libraries. No passive watching. Everything is built to help you understand, practice and apply what you learn.</p>

              <button>Explore more <BiRightArrowAlt className={styles.icon} /></button>
            </div>
            <div className={styles.rCourseContent}>
              <div className={styles.cardsGrid}>
                <div className={styles.card}>
                  <div className={styles.visual}>
                    <MdAutoGraph className={styles.icon} />
                  </div>
                  <h3>Choose your path</h3>
                  <p>Browse by category, career goal, or take a 3 minute assessment to get a personalised plan.</p>
                </div>
                <div className={styles.card}>
                  <div className={styles.visual}>
                    <PiStepsBold className={styles.icon} />

                  </div>
                  <h3>Learn your way</h3>
                  <p>Learn at your own pace with bite-sized lessons, interactive challenges, and downloadable project templates.</p>
                </div>
                <div className={styles.card}>
                  <div className={styles.visual}>
                    <FaLaptopCode className={styles.icon} />

                  </div>
                  <h3>Build & practice</h3>
                  <p>Work on real-world industry projects with instant test suite feedback and live collaborative workspaces.</p>
                </div>
                {/* <div className={styles.card}>
                <div className={styles.visual}>
                  <PiCertificateFill className={styles.icon}/>
                 
                </div>
                <h3>Earn & share</h3>
                <p>Acquire cryptographically verifiable certificates, benchmark skills, and share verified portfolio credentials.</p>
              </div> */}

              </div>
            </div>
          </div>

        </section>
        <section className={styles.bottomSection}>
          <div className={styles.wrapper}>
            <div className={styles.banner}>
              <div className={styles.bannerContent}>
                <span>Let's connect</span>
                <h2>Your next skill could change everything.</h2>
                <p>Start with one course. Build something meaningful. Keep going from there.</p>
              </div>
              <button>Explore the library <BiRightArrowAlt className={styles.icon} /></button>
            </div>
          </div>
        </section>





      </div>

    </div>
  );
}
