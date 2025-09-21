import React from 'react'
import { reviews } from './reviews.js'
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/splide/dist/css/themes/splide-default.min.css';

const Testimonials = () => {
  return (
    <section className='testimonial-container'>
        <Splide options={ {
          type: 'loop',
          perPage: 5,
          perMove: 1,
          gap: '1rem',
          pagination: true,
          arrows: true,
          padding: '3rem',
          snap: true,
          speed: 1000,
          autoplay: true,
          rewind: false,
          pauseOnFocus: false,
          } }>
          {reviews.map((review) => {
              return (
              <SplideSlide key={review.id}>
              <div className='testimonial-card' key={review.id}>
                <div className='testimonial-text'>
                  <p>{review.review}</p>
                </div>
                <div className='testimonial-author'>
                  <h3>{review.name}</h3>
                  <img src={review.img} className='reviews-img' alt='' />
                  <span className='star'>&#9733;</span>
                    <span className='star'>&#9733;</span>
                    <span className='star'>&#9733;</span>
                    <span className='star'>&#9733;</span>
                    <span className='star'>&#9733;</span>
                </div>
                </div>
          </SplideSlide>
          )
        })}
        </Splide>
    </section>
  )
}

export default Testimonials;
  