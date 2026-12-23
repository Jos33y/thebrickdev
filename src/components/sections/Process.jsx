/**
 * Process - five steps as one course of bricks. The orange one is the launch.
 */

import { process } from '../../data/portfolio';

const Process = () => (
  <section className="content-section" id="process">
    <div className="container">
      <div className="section-intro">
        <h2>From idea to launch, step by step</h2>
        <p>The same five steps for every project, so you always know what comes next.</p>
      </div>

      <ol className="process-course">
        {process.map(({ step, title, description }) => (
          <li key={step} className={title === 'Launch' ? 'is-launch' : undefined}>
            <span aria-hidden="true">{step}</span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
