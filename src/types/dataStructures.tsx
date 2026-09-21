type Lessons = {
    id: string,
    urlpath: string,
    title: string,
    estimatedTime: string,
    lastUpdated: string,
    updatedAuthor: string,
}
export type Level =
  | "Beginner"
  | "Intermediate"
  | "Advanced";

type Module = {
    urlpath: string,
    title: string,
    level: Level,
    lessons: Lessons[]
}

export type Course = {
    // [courseName: string]: {
    category: string,
    course: string,
    urlpath: string,
    module: Module[]
    // }
}

// type CourseDataStructure = {
//     html: Course,
//     css: Course,
//     javascript: Course
// }
export type CourseDataStructure = Record<string, Course>;

