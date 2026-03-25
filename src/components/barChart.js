import React from "react";
import Bars from "./bars";
import XAxis from "./xAxis";
import YAxis from "./yAxis";

function BarChart({ offsetX, offsetY, data, xScale, yScale, height, width, selectedStation, setSelectedStation }) {



    return (
        <g transform={`translate(${offsetX}, ${offsetY})`}>

            <Bars
                data={data}
                xScale={xScale}
                yScale={yScale}
                height={height}
                selectedStation={selectedStation}        
                setSelectedStation={setSelectedStation}  
            />

            <YAxis
                yScale={yScale}
                height={height}
                axisLable={"Bikers start from"}
            />

            <XAxis
                xScale={xScale}
                height={height}
                width={width}
            />

        </g>
    );
}

export default BarChart;