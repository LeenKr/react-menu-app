import React from "react";
import MultiplePizzas from "../assets/multiplePizzas.jpg";
import '../styles/About.css';

function About() {
  return (
    <div className="about">
      <div
        className="aboutTop"
        style={{ backgroundImage: `url(${MultiplePizzas})` }}
      ></div>
      <div className="aboutBottom">
      <h1>ABOUT US</h1>
      <p>
      🍕 Welcome to Señor Pizza – The Ultimate Pizza Experience in Saida! <br/>

        Located in the heart of Saida, Señor Pizza is your go-to destination for
        mouthwatering, freshly baked pizzas made with love and the finest
        ingredients. Whether you’re craving a classic Margherita, a cheesy
        Pepperoni, or a gourmet specialty pizza,we’ve got something for
        everyone! Our dough is made fresh daily, topped with rich tomato sauce,
        premium cheese, and a variety of delicious toppings to satisfy every
        taste. At Señor Pizza, we believe that great food brings people
        together. That’s why we also offer a cozy dining atmosphere, fast
        delivery, and friendly service to ensure you have the best pizza
        experience in town. Whether you're dining in, grabbing a takeaway, or
        ordering for delivery, we promise every bite will be unforgettable!
        <br/>
        📍Visit us in Saida and taste the magic of Señor Pizza! 
      </p>
      </div>
    </div>
  );
}

export default About;
