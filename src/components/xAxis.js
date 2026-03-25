//`<XAxis />` has the following properties,
// - xScale: the scale of the x-axis
// - height: the height of the scatter plot
// - width: the width of the scatter plot
// - axisLabel: the name of the axis
// - `<YAxis />` has the following properties,
// - yScale: the scale of y-axis
// - height: the height of the scatter plot
// - axisLabel: the name of the axis
// - **`<Points />`**: it is defined in the module points.js. The radius of each `<circle />` is 5 and the color is `steelblue`, and the `<Points />` has the following properties,
// - data: the data items
// - xScale: the scale for the x coordinate
// - yScale: the scale for the y coordinate




import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

function XAxis(props){
    const { xScale, height, width, axisLable } = props;
    const ref = useRef();

    if(xScale) {

        useEffect(() => {
            if(typeof(xScale.domain()[0]) === "number") {
                // linear scale (scatter)
                d3.select(ref.current)
                .call(d3.axisBottom(xScale));
            } else {
                // band scale (bar chart)
                const axis = d3.axisBottom(xScale);

                d3.select(ref.current)
                .call(axis)
                .selectAll("text")
                .attr("transform", "rotate(-45)")
                .style("text-anchor", "end")
                .attr("dx", "-0.6em")
                .attr("dy", "0.25em");
            }
        }, [xScale]);

        return (
            <g>
                <g
                    ref={ref}
                    transform={`translate(0, ${height})`}
                />
                <text
                    x={width / 2}
                    y={height + 35}
                    textAnchor="middle"
                >
                    {axisLable}
                </text>
            </g>
        );

    } else {
        return <g></g>
    }
}

export default XAxis