import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Analyst Intern</h4>
                <h5>BKG Overseas (Remote)</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Analyzed 10K+ multi-source financial records and built interactive dashboards that increased reporting accuracy and improved
              decision-making efficiency by 30%. Implemented AI/GenAI-driven automation reducing manual effort by 40% and report turnaround time by 35%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B. Tech in Computer Science and Engineering</h4>
                <h5>Vellore Institute of Technology (VIT)</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Currently pursuing a Bachelor of Technology in Computer Science and Engineering with a specialization in E-Commerce Tech.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
