import { baseskills, coreskills, databaseskills, toolskills } from "@/constants";
import { motion } from "framer-motion";

const IKnow = () => {
  return (
    <div className="whatiknow_wrapper" id="iknow">
      <div className="whatiknow_heading" id="whatIknowMobile">
        <h1 className="header-h">What I Know?</h1>
        <p className="text-lg mx-2 md:text-4xl">
          Here&apos;s the list of langs I know and I&apos;m good at!
        </p>
      </div>
      <div className="whatiknow_content_wrapper max-w-7xl w-full px-[4%]">
        <div className="whatiknow_intro_strip">
          <span>Frontend polish</span>
          <span>Backend problem solving</span>
          <span>Mobile delivery</span>
          <span>Tooling and deployment</span>
        </div>
        <div className="whatiknow_content">
          <div className="whatiknow_box_wrapper">
            <h1>BASE</h1>
            <div className="whatiknow_box_skills">
              {baseskills.map((item, index) => (
                <div className="whatiknow_box_skill" key={index}>
                  <div className="whatiknow_skill_topline">
                    <span>{item.name}</span>
                    <strong>{item.percentage}%</strong>
                  </div>
                  <div className="whatiknow_box_skill_progress">
                    <motion.div
                      className="whatiknow_box_skill_progress_elem"
                      style={{ width: `${item.percentage}%`, transformOrigin: "left" }}
                      initial={{ scaleX: 0 }}
                      transition={{ duration: 0.7 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="whatiknow_box_wrapper">
            <h1>CORE</h1>
            <div className="whatiknow_box_skills">
              {coreskills.map((item, index) => (
                <div className="whatiknow_box_skill" key={index}>
                  <div className="whatiknow_skill_topline">
                    <span>{item.name}</span>
                    <strong>{item.percentage}%</strong>
                  </div>
                  <div className="whatiknow_box_skill_progress">
                    <motion.div
                      className="whatiknow_box_skill_progress_elem"
                      style={{ width: `${item.percentage}%`, transformOrigin: "left" }}
                      initial={{ scaleX: 0 }}
                      transition={{ duration: 0.7 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="whatiknow_box_wrapper">
            <h1>DATABASES</h1>
            <div className="whatiknow_box_skills">
              {databaseskills.map((item, index) => (
                <div className="whatiknow_box_skill" key={index}>
                  <div className="whatiknow_skill_topline">
                    <span>{item.name}</span>
                    <strong>{item.percentage}%</strong>
                  </div>
                  <div className="whatiknow_box_skill_progress">
                    <motion.div
                      className="whatiknow_box_skill_progress_elem"
                      style={{ width: `${item.percentage}%`, transformOrigin: "left" }}
                      initial={{ scaleX: 0 }}
                      transition={{ duration: 0.7 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="whatiknow_box_wrapper">
            <h1>TOOLS</h1>
            <div className="whatiknow_box_skills">
              {toolskills.map((item, index) => (
                <div className="whatiknow_box_skill" key={index}>
                  <div className="whatiknow_skill_topline">
                    <span>{item.name}</span>
                    <strong>{item.percentage}%</strong>
                  </div>
                  <div className="whatiknow_box_skill_progress">
                    <motion.div
                      className="whatiknow_box_skill_progress_elem"
                      style={{ width: `${item.percentage}%`, transformOrigin: "left" }}
                      initial={{ scaleX: 0 }}
                      transition={{ duration: 0.7 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IKnow;
