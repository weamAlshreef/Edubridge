import React from 'react'
import { cardData } from '../data.jsx';
import Card from './Card.jsx';

export default function Home() {
    return (
    <section id='home'>
        <div className="container">
            <div className="home-header">
                <span>Join Us</span>
                <h1>Best Learning Platform</h1>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quos, culpa est eveniet sunt?</p>
                <a href="#" className='btn btn-red'>
                    Get Quote Now
                </a>
                <a href="#" className='btn btn-transparent'>
                    Learn More
                </a>
            </div>
            <div className="card-container">
                {cardData.map((card) => {
                    const {title, id, bgColor, color, description, img} = card;
                    return<Card key={id} title={title} bgColor={bgColor} color={color} description={description} img={img} />;
                })}
            </div>
        </div>
    </section>
)
}
