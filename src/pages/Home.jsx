import AppCard from "../components/AppCard";

function Home() {
  return (
    <>
      <h1 className="heading">
        EEE Student Dashboard
      </h1>

      <div className="dashboard">

        <AppCard
          icon="📚"
          title="Courses"
          description="View all courses"
          path="/courses"
        />

        <AppCard
          icon="⚡"
          title="EEE Projects"
          description="Project Ideas"
          path="/projects"
        />

        <AppCard
          icon="💼"
          title="Placement"
          description="Interview Preparation"
          path="/placement"
        />

        <AppCard
          icon="🤖"
          title="AI Projects"
          description="AI for EEE"
          path="/ai-projects"
        />

        <AppCard
          icon="🔌"
          title="Arduino"
          description="Embedded Projects"
          path="/arduino"
        />

      </div>
    </>
  );
}

export default Home;