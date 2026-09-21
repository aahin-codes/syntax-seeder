"use client"

import { useEffect, useState } from 'react'
import { FaHtml5 } from 'react-icons/fa6'
import Styles from './_courses.module.scss'
import CourseCard, { CourseCardProps } from './components/CourseCard'
import { Map } from 'lucide-react'
import { IoBookOutline } from 'react-icons/io5'
import { BiSearch } from 'react-icons/bi'

type ApiResponse = {
    status: number
    courses: { _id: string; title: string; slug: string; category: string; totalLessons: number; totalHours: number }[]
    modules: { _id: string; courseId: string; title: string; slug: string; level: string; locked: boolean; totalLessons: number; totalHours: number }[]
    lessons: { slug: string; courseId: string; moduleId: string }[]
}

const CoursesPage = () => {
    const [cards, setCards] = useState<CourseCardProps[]>([]);
    const [category, setCategory]= useState<String[]>([]);


    useEffect(() => {
        fetch('/api/courses')
            .then((r) => r.json())
            .then(({ data }: { data: ApiResponse }) => {
                const mapped: CourseCardProps[] = data.courses.map((course) => ({
                    _id: course._id,
                    title: course.title,
                    slug: course.slug,
                    category: course.category,
                    totalLessons: course.totalLessons,
                    totalHours: course.totalHours,
                    modules: data.modules.filter((m) => m.courseId === course._id),
                    previewLessons: data.lessons.filter((l) => l.courseId === course._id),
                }))
                setCards(mapped)
                setCategory(mapped.map(card => card.category));
                
            })
    }, [])
    return (
        <section className={Styles.course}>
            <div className={Styles.courseHero}>
                <div className={Styles.wrapper}>
                    <span><IoBookOutline className={Styles.icon} /> Comprehensive Engineering Curriculum</span>
                    <h1>Explore Courses & Masterclasses</h1>
                    <p>From foundational TypeScript and React architecture to distributed Kafka streaming and AI agent orchestrations.</p>
                    <div className={Styles.searchContainer}>
                        <div className={Styles.search}>
                            <BiSearch/>
                            <input type="text" placeholder='Search courses, keywords, technologies...'/>
                        </div>
                         <div className={Styles.categories}>
                            <div className={Styles.select}>All Categoris</div>
                            <ul>
                                {category.map(cat => <li key={cat as string}>{cat}</li>)}
                            </ul>
                         </div>
                         <div>
                            <button>All</button>
                            <button>Beginner</button>
                            <button>Intermediate</button>
                            <button>Advanced</button>
                         </div>

                    </div>

                </div>

                {/* <div className={Styles.chStats}>
                    <div className={Styles.chStat}>
                        <div className={Styles.chStatNum}>4</div>
                        <div className={Styles.chStatLbl}>Tracks</div>
                    </div>
                    <div className={Styles.chStat}>
                        <div className={Styles.chStatNum}>247</div>
                        <div className={Styles.chStatLbl}>Lessons</div>
                    </div>
                    <div className={Styles.chStat}>
                        <div className={Styles.chStatNum}>168 hrs</div>
                        <div className={Styles.chStatLbl}>Content</div>
                    </div>
                </div> */}
                {/* <div className={Styles.hBagde}>
                    <small>All courses, one platform.</small>
                </div>
                <h1>Everything you need to build <span>real things.</span></h1>
                <p>Structured tracks across Frontend, Backend, Data Science and Networking.</p> */}
            </div>

            <div className={Styles.coursesList}>
                {cards.map((card) => <CourseCard key={card._id} {...card} />)}
            </div>
            <div className={Styles.bottomBanner}>
                <div className={Styles.bbLeft}>
                    <div className={Styles.bbLeftLabel}>Not sure where to start?</div>
                    <h3>Start with HTML — it takes 3 hours.</h3>
                    <p>Every developer starts here. Free, beginner-friendly, and the foundation of everything else on this platform.</p>
                </div>
                <div className={Styles.bbBtnContainer}>
                    <button><FaHtml5 className={Styles.icon} /> Start HTML for free</button>
                    <button><Map className={Styles.icon} /> View roadmap</button></div>
            </div>

        </section>
    )
}

export default CoursesPage