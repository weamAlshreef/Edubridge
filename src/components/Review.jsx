import React from 'react'

export default function Review({ img, name, stars, description, job ,id}) {
    return (
        <div className="rating">
            <span className="stars">{stars}</span>
            <p className="description">{description}</p>
            <div className="person">
                <img src={img} alt={name} />
                <div>
                    <h3 className="text-primary">{name}</h3>
                    <p className="job">{job}</p>
                </div>
            </div>
        </div>
    )
}
