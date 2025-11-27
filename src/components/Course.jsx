import React from 'react'
import { FaBookOpen, FaStar , FaChevronRight} from 'react-icons/fa';
import { IoMdAlarm } from 'react-icons/io';


export default function Course({ department, img, title, rating, description, sales, price, discount, duration, lessons }) {
    return (
    <div className="course">
        <span className='sale'>Sale</span>
        <img src={img} alt={title} />
        <div className="content">
            <div className="course-field">
                <p className="department">{department}</p>
                <p className="rating">
                <FaStar />{rating}
                </p>
            </div>
            <h3 className="course-title">{title}</h3>
            <p className="description">{description}</p>
            <p className="sales">{sales} Sales</p>
            <p className="price">
                <del>{price}</del> 
                <span className='text-secondry'>{discount}</span>
            </p>
            <div className="course-info">
                <p className="duration">
                    <IoMdAlarm />
                    {duration}
                    </p>
                <p className="lessons">
                    <FaBookOpen />
                    {lessons}
                    </p>
            </div>
            <a href='#' className='btn-learn'>Learn More
                        <FaChevronRight />
                    </a>
        </div>
    </div>
    );
}
