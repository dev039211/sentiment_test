<script>
        var data = [{
            type: "indicator",
            mode: "gauge+number",
            value: {{ sentiment['custom model positive'] }},
            font: { color: "yellow", family: "lato" },
            delta: { position: "top", reference: 0, increasing: { color: "#49b170" } },
            gauge: {
                axis: { range: [0, 100], tickwidth: 0, tickcolor: "white" },
                bar: { color: "#000" },
                bgcolor: "#f4f4f4",
                borderwidth: 2,
                bordercolor: "black",
                steps: [
                    { range: [0, 20], color: "rgba(200, 0, 0, 0.8)" },
                    { range: [21, 40], color: "rgba(247, 156, 71, 0.8)" },
                    { range: [41, 60], color: "rgba(255, 218, 112, 0.8)" },
                    { range: [61, 80], color: "rgba(125, 223, 180, 0.8)" },
                    { range: [81, 100], color: "rgba(30, 130, 76, 0.8)" }
                ]
            }
        }];

        var layout = {
            width: 500,
            height: 400,
            margin: { t: 25, r: 25, l: 25, b: 25 },
            paper_bgcolor: "white",
            font: { color: "#333333", family: "lato" }
        };

        var data2 = [{
            type: 'bar',
            x: [{{ sentiment['pos'] * 100 }}, {{ sentiment['neu'] * 100 }}, {{ sentiment['neg'] * 100 }}],
            y: ['Positive', 'Neutral', 'Negative'],
            orientation: 'h',
            marker: {
                color: ['rgba(30, 130, 76, 0.8)', 'rgba(255, 218, 112, 0.8)', 'rgba(200, 0, 0, 0.8)']
            }
        }];

        Plotly.newPlot('barChart', data2, { width: 500 });
        Plotly.newPlot('gauge', data, layout);
    </script>