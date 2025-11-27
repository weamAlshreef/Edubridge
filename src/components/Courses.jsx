import React from 'react'
import SectionHeader from './SectionHeader'
import { coursesData } from '../data';
import Course from './Course';

export default function Courses() {
    return (
    <section id="courses">
        <div className="container">
            <SectionHeader title="Make Online Learning More Accessible"
            description="Education is the most powerful weapon which you can use to change the world.
            invest in your future by learning new skills online, anytime, anywhere, with our extensive 
            library of courses, certificates, and degrees from world-class universities and companies,
            all designed to help you achieve your goals, no matter where you are in your career journey."
            />
            <div className="course-container">
                {coursesData.map((course) => {
                    const {id, img, department, title, rating, description, sales, price, discount, duration, lessons} = course;
                    return ( <Course key={id}
                    department={department} 
                    img={img} 
                    title={title}
                    rating={rating}
                    description={description} 
                    sales={sales}
                    price={price}
                    discount={discount}
                    duration={duration}
                    lessons={lessons}/>
                );
                })}
                    </div>
            </div>
    </section>
  );
}
