/**
 * Hero - "Bring the vision. We'll build it."
 * The wall beside the words is made of real projects. Its top course is laid
 * when the page opens (see .hero-wall in src/styles/home.css).
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../common';
import { stats } from '../../data/portfolio';
import { projectById, projectPath } from '../../data/projects';

// The wall is 12 units wide: [first unit, width, project id or colour].
// Joints never sit above each other, as in a real wall.
const COURSES = [
  [[4, 4, 'orange']],
  [[2, 3, 'dark'], [5, 5, 'remvo'], [10, 2, 'dark']],
  [[0, 3, 'dark'], [3, 5, 'cart-and-keep'], [8, 4, 'dark']],
  [[0, 5, 'locappoint'], [5, 4, 'dark'], [9, 3, 'orange']],
  [[0, 3, 'dark'], [3, 5, 'blacktribe-fashion'], [8, 4, 'dark']],
];

const Hero = () => {
  const [isBuilt, setIsBuilt] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsBuilt(true), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <h1>
            Bring the vision. <span>We&rsquo;ll build it.</span>
          </h1>
          <p className="hero__intro">
            We are a business software studio. We design and build the systems a business runs on:
            booking platforms, client portals and online stores.
          </p>
          <div className="hero__actions">
            <Link to="/#contact" className="btn btn-primary btn-lg">
              Book a free call
            </Link>
            <Link to="/#work" className="btn btn-secondary btn-lg">
              See our work
              <ArrowRightIcon size={18} />
            </Link>
          </div>
          <p className="hero__facts">
            <strong>{stats.completedProjects}</strong> projects for <strong>{stats.happyClients}</strong> clients,
            with <strong>{stats.yearsExperience}</strong> years of experience
          </p>
        </div>

        <div className={isBuilt ? 'hero-wall is-built' : 'hero-wall'}>
          {COURSES.flatMap((course, row) =>
            course.map(([start, width, what], index) => {
              const place = { gridRow: row + 1, gridColumn: `${start + 1} / span ${width}`, '--turn': (1 - row) * 3 + index };
              const kind = row < 2 ? 'hero-wall__brick hero-wall__brick--new' : 'hero-wall__brick';
              const project = projectById[what];
              return project ? (
                <Link key={what} to={projectPath(what)} className={kind} style={place}>
                  <img src={`/projects/brick-${what}.webp`} alt={`${project.name}: ${project.category}`} width="640" height="246" />
                </Link>
              ) : (
                <span key={`${row}-${start}`} className={`${kind} hero-wall__brick--${what}`} style={place} />
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
