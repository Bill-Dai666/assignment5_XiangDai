import React from "react";

function Points(props) {
    const { 
        data, 
        xScale, 
        yScale, 
        selectedStation, 
        setSelectedStation,
        setTooltipX,
        setTooltipY,
        setTooltipData 
    } = props;

    if (!data) return <g></g>;

    return (
        <g>

            {selectedStation !== null && (
                <rect
                    x={0}
                    y={0}
                    width={xScale.range()[1]}
                    height={yScale.range()[0]}
                    fill="yellow"
                    opacity={0.2}
                />
            )}

            {data.map((d, i) => (
                <circle
                    key={i}
                    cx={xScale(d.tripdurationS)}
                    cy={yScale(d.tripdurationE)}
                    r={selectedStation === d.station ? 10 : 5}
                    fill={selectedStation === d.station ? "red" : "steelblue"}
                    onMouseEnter={(event) => {
                        setSelectedStation(d.station);
                        setTooltipX(event.pageX);
                        setTooltipY(event.pageY);
                        setTooltipData(d);
                    }}
                    onMouseOut={() => {
                        setSelectedStation(null);
                        setTooltipData(null);
                    }}
                />
            ))}

        </g>
    );
}

export default Points;