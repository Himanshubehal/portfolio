import styles from "./UpNext.module.css"


const nextProject = {
  name: "Cafe POS (in progress)",
  description: "A billing and order system for cafes, with tables, kitchen tickets, GST bills, payments and sales reports, plus AI features like a sales assistant and an invoice scanner",
  steps: [
    { text: "Plan the features", done: true },
    { text: "Build the frontend(in progress)", done: false },
    { text: "Build the backend(in progress)", done: false },
    { text: "Ship it live", done: false },
  ]
}
const learningNext = ["TypeScript", "Next.js", "PostgreSQL", "Prisma"];



function UpNext(){


    return (
        <section className={`section ${styles.UpNext}`}>
            <h2>Up next on the board</h2>
            <p>What I'm building and learning next</p>
            <div className={styles.frame}>
                <div className={styles.board}>
                    <h3 className={styles.labelYellow}>Next project</h3>
                    <div>
                        <p className={styles.projectName}>{nextProject.name}</p>
                        <p className={styles.projectDesc}>{nextProject.description}</p>
                        <ul className={styles.checklist}>
                            {nextProject.steps.map((step) => (
                                <li key={step.text} className={step.done ? styles.done : ""}>{step.text}</li>
                            ))}
                        </ul>
                    </div>
                    <h3 className={styles.techLearn}>Tech I'm learning next</h3>
                    <ul className={styles.learnList}>
                        {learningNext.map((tech) => (
                            <li key={tech}>{tech}</li>
                        ))}
                    </ul>
                    <p className={styles.stayTuned}>Stay tuned!</p>
                    <span className={styles.eraser}></span>
                </div>
            </div>
        </section>
    )

}


export default UpNext