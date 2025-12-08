import Hero from "@/components/hero"
import ProjectCard from "@/components/project-card"
import Contact from "@/components/contact"
import NavBar from "@/components/nav"
import About from "@/components/about"
import ParticlesBackground from "@/components/particles-background"

const NAME = "Hello, i'm Hanzen Jonathan"
const GPA = "3.83"

const GITHUB_URL = "https://github.com/Hjonss/FaceMe-AI-Image_Detection"
const SCREENSHOT_SRC = "/Images/home_project1.png"

const GITHUB_URL_2 = "https://github.com/Hjonss/South-Jakarta-House-Price-Prediction"
const SCREENSHOT_SRC_2 = "/Images/home_project2.png"

const GITHUB_URL_3 = "https://github.com/Hjonss/deteksi-emosi-realtime"
const SCREENSHOT_SRC_3 = "/Images/home_project3.png"

export default function Page() {
  return (
    <main className="relative min-h-dvh">
      <ParticlesBackground />
      <NavBar />
      <Hero name={NAME} gpa={GPA} />
      <About />
      <section id="projects" className="mx-auto max-w-5xl scroll-mt-28 px-6 pb-16">
        <h2 className="sr-only">Projects</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <ProjectCard
            title="Face Me"
            role="Role: Deep Learning Specialist"
            description="Face Me and is an interactive web application to address the growing issue of misinformation from social media. The project
            began with research focused on state of the art methods in computer vision. We investigated various techniques for detecting
            AI-generated images, concluding that deep learning approach, specifically a Convolutional Neural Network (CNN) as the most
            effective solution.
            "
            githubUrl={GITHUB_URL}
            imageSrc={SCREENSHOT_SRC}
            imageAlt="Screenshot of my project website"
          />
          <ProjectCard
            title="South Jakarta House Price Prediction"
            role="Role: Full-Stack Developer"
            description="South Jakarta House Price Prediction Application is a data-driven web application deployed locally via Flack, and built to
            provide a reliable tool for navigating the complexities of the real estate market. The project began with research focused on
            various machine learning regression techniques to find the most accurate predictor of property values. After comparing four
            distinct models including Linear Regression (76%), Ridge Regression (75%), Support Vector Regression (67%), and Random
            Forest (86%); Random Forest model provide the most effective and accurate solution."
            githubUrl={GITHUB_URL_2}
            imageSrc={SCREENSHOT_SRC_2}
            imageAlt="Screenshot of my second project"
          />
          <ProjectCard
            title="Real Time Emotion Detection"
            role="Role: Backend Developer"
            description="Real-Time Emotion Detection Developed a high-performance computer vision web application to detect human facial emotions in real-time. Integrated a custom-trained YOLOv11 model with a FastAPI backend, utilizing WebSockets for low-latency data streaming. Implemented client-side rendering via HTML5 Canvas to optimize performance and achieve high FPS."
            githubUrl={GITHUB_URL_3}
            imageSrc={SCREENSHOT_SRC_3}
            imageAlt="Screenshot of my third project"
          />
        </div>
      </section>
      <Contact
        id="contact"
        email="hanzen.jonathan@binus.ac.id"
        phone="0852-2402-3332"
        githubUrl="https://github.com/Hjonss"
        linkedinUrl="https://www.linkedin.com/in/hanzen-jonathan-269226295/"
      />
    </main>
  )
}
