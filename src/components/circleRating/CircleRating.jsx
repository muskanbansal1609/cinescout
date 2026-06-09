import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

import "./style.scss";

const CircleRating = ({ rating }) => {
    return (
        <div className="circleRating">
            <CircularProgressbar
                value={rating}
                maxValue={10}
                text={rating}
                styles={buildStyles({
                    pathColor:
                        rating < 5
                            ? "#004080" // Darker blue for low ratings
                            : rating < 7
                            ? "#00509e" // Medium blue for average ratings
                            : "#0074d9", // Bright blue for high ratings
                })}
            />
        </div>
    );
};

export default CircleRating;