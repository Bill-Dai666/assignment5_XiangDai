import React from "react";

function getColor(selectedStation, station) {
    return station === selectedStation ? "red" : "steelblue";
}

function Bars({ 
    data, 
    xScale, 
    yScale, 
    height,
    selectedStation,
    setSelectedStation
}) {
    if (!data) return <g />;

    return (
        <g>
            {data.map((d, i) => (
                <rect
                    key={i}
                    x={xScale(d.station)}
                    y={yScale(+d.start)}
                    width={xScale.bandwidth()}
                    height={height - yScale(+d.start)}
                    fill={getColor(selectedStation, d.station)}
                    onMouseEnter={() => setSelectedStation(d.station)}
                    onMouseOut={() => setSelectedStation(null)}
                />
            ))}
        </g>
    );
}

export default Bars;