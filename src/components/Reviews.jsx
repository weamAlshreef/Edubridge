import React from 'react'
import SectionHeader from './SectionHeader'
import { ratingData } from '../data'
import Review from './Review';

export default function Reviews() {
    return (
        <section id="reviews">
            <div className="container">
                <SectionHeader
                    title={"Each and every student matters"}
                    description={`
                        We believe that every student is unique and deserves personalized attention
                        which is why we are committed to providing individualized support and guidance 
                        to help each learner achieve their full potential.
                    `}
                />
                <div className="ratings">
                    {ratingData.map((rating) => {
                        const { id, img, name, stars, description, job } = rating;
                        return <Review key={id}
                            img={img}
                            name={name}
                            stars={stars} 
                            description={description}
                            job={job} />;
                    })}
                </div>
            </div>
        </section>
    )
}
