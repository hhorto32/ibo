// Final Project – converted from https://observablehq.com/@haley-horton/final-project

const _1 = (md) => md`# IB -Data in Pictures`;

const _2 = (md) => md`## What is IB?
The International Baccalaureate Diploma program is a two year college preparatory curriculum. It culminates in students sitting 2-3 exams per course as well as writing an 10 page essay per course. Each exam is worth up to 7 marks - a perfect score is 7 marks. To pass the diploma, students take 5 courses and three pre-set extracurricular assignments (a service oriented project, a philosophy course and the last is a long essay). All students have to take math - which has two different foci and two levels for each (total of 4 courses). The two foci are:
- Analysis (AA), which is Calculus & abstract math focused
- Applications (AI), which is statistics focused and network oriented.
`;

const _3 = (md) => md`## Background
My data will center around specifically Math Analysis, as that is the most enrolled math course and also most closely resembles US curriculum higher education standards.

When teaching, it was difficult to explain to my students, parents & administration exactly why scoring well on the IB math exam was difficult. If you look at graphs and data from the IB, they publish huge pdfs of the data, but highlight averages, which are skewed heavily by heavy hitting math programs (notably - Indonesia, Hong Kong etc.).
Specifically, I wanted to make graphs that could help me better understand:
- ### Who is in IB?
  *IB graphs emphasize that it's an equally distributed world program.*
- ### How hard is the math exam vs. the AP Calc & Stats exams?
*According to the IB, 50% of students pass the math exams.*
- ### How likely are you as an American student to pass the IB diploma?
  *According to the IB, 82% of students pass the diploma.*
- ### What exactly is on an IB math exam? Are there any focus areas?
*US ideology about what a math exam looks like vs. how IB math exams are structured are very different. According to the IB, they have a set % that the teacher is supposed to teach over the two years. One might assume that the exams follow this focus criterion. It does not.*
`;

const _30 = (md) => md`# How many students does each nation have in an IB program?
 When I first started this project, I assumed most students were outside of the US - namely China or Spain. This was an incorrect assumption, as shown by the graph below. This is based on student enrollment data from 2025 from IB Statistical Bulletin. The IB statistical bulletin emphasizes programs (number of schools) *not* student enrollment. By student enrollment, as seen below, the US is clearly has the largest enrollment.`;

function _chart2(pack, data, d3, width, height, format, DOM, color) {
  const root = pack(data);
  const container = d3.create("div").style("position", "relative");
  const svg = container.append("svg")
      .attr("viewBox", [0, 0, width, height])
      .attr("font-family", "sans-serif")
      .attr("text-anchor", "middle");
  const tooltip = container.append("div")
      .style("position", "absolute").style("visibility", "hidden")
      .style("background", "rgba(15, 23, 42, 0.9)").style("color", "#fff")
      .style("padding", "6px 10px").style("border-radius", "4px")
      .style("font-size", "12px").style("font-family", "sans-serif")
      .style("pointer-events", "none").style("box-shadow", "0 2px 6px rgba(0,0,0,0.2)");
  const leaf = svg.selectAll("g")
    .data(root.leaves())
    .join("g")
      .attr("transform", d => `translate(${d.x + 1},${d.y + 1})`)
      .on("mouseover", function(event, d) {
        d3.select(this).select("circle").attr("stroke", "#000").attr("stroke-width", 2);
        tooltip.style("visibility", "visible")
          .html(`<strong>${d.data.country}</strong><br/>Value: ${format(d.value)}`);
      })
      .on("mousemove", function(event) {
        const [x, y] = d3.pointer(event, container.node());
        tooltip.style("top", `${y - 10}px`).style("left", `${x + 15}px`);
      })
      .on("mouseout", function() {
        d3.select(this).select("circle").attr("stroke", null);
        tooltip.style("visibility", "hidden");
      });
  leaf.append("circle")
      .attr("id", d => (d.leafUid = DOM.uid("leaf")).id)
      .attr("r", d => d.r)
      .attr("fill-opacity", 0.7)
      .attr("fill", d => color(d.data.value));
  leaf.append("clipPath")
      .attr("id", d => (d.clipUid = DOM.uid("clip")).id)
    .append("use")
      .attr("xlink:href", d => d.leafUid.href);
  leaf.append("text")
      .attr("clip-path", d => d.clipUid)
      .attr("font-size", d => {
        const words = d.data.country.split(/(?=[A-Z][a-z])|\s+/g);
        const maxWordLength = d3.max(words, w => w.length) || 1;
        const widthBasedSize = (d.r * 1.3) / (maxWordLength * 0.6);
        const heightBasedSize = (d.r * 1.6) / words.length;
        return `${Math.min(widthBasedSize, heightBasedSize, 30)}px`;
      })
    .append("a").attr("target", "_self")
    .selectAll("tspan")
    .data(d => d.data.country.split(/(?=[A-Z][a-z])|\s+/g))
    .join("tspan")
      .attr("x", 0)
      .attr("y", (d, i, nodes) => `${i - nodes.length / 2 + 0.8}em`)
      .text(d => d);
  return container.node();
}

const _34 = (md) => md`# What % on average do I need to pass IB math vs. AP math exams?`;

function _4(Plot, file2) {
  return Plot.plot({
    axis: null, label: null, height: 460, width: 1000, marginTop: 20, marginBottom: 100,
    subtitle: "2020-2026 Courses",
    marks: [
      Plot.axisFx({lineWidth: 10, anchor: "bottom", dy: 20}),
      Plot.waffleY({length: 1}, {y: 100, fillOpacity: 0.4, rx: "100%"}),
      Plot.waffleY(file2, {fx: "Subject", y: "averagetopass", rx: "100%", fill: ["#287271","#287271","#287271","#287271","#e76f51","#e76f51"]}),
      Plot.text(file2, {fx: "Subject", text: d => (d.averagetopass / 100).toLocaleString("en-US", {style: "percent"}), frameAnchor: "bottom", lineAnchor: "top", dy: 7, fill: "navy", fontSize: 24, fontWeight: "bold"})
    ]
  });
}

const _35 = (md) => md`## What Percent of Students Recieved Each Mark?

This chart would be helpful if I have students and/or parents to understand which exams are difficult. This also shows that students are more likely to get a higher grade in history vs. math.`;

const _sldata = (FileAttachment) => FileAttachment("math_gp_SL_pivoted_cleaned.csv").csv({typed: "auto"});

const _viewof_sl_data = (Inputs) =>
  Inputs.checkbox(["one", "two", "three", "four", "five", "six", "seven"], {label: "Marks Awarded"});

function _9(Plot, mycolors, sldata, sl_data) {
  return Plot.plot({
    height: 500,
    x: {axis: null},
    y: {tickFormat: "s", grid: true, domain: [0, 50]},
    color: {range: mycolors, legend: true},
    title: "Math & History Grade Boundaries",
    subtitle: "2020-2026 Courses",
    marks: [
      Plot.barY(sldata, {
        x: "scores",
        y: d => d.value / 7,
        fill: "scores",
        fillOpacity: d => sl_data.length === 0 || sl_data.includes(d.scores) ? 1 : 0.15,
        fx: "Subject",
        sort: {x: null, color: null, fx: {value: "-y", reduce: "mean"}}
      }),
      Plot.ruleY([0])
    ]
  });
}

const _file2 = (FileAttachment) => FileAttachment("average_math - Sheet1.csv").csv({typed: "auto"});
const _mycolors = () => ["#e76f51", "#f4a261", "#BA8E23", "#8ab17d", "#2a9d8f", "#287271", "#264653"];
const _pack = (d3, width, height) => data => d3.pack()
    .size([width - 1, height - 1])
    .padding(3)(d3.hierarchy({children: data}).sum(d => d.value));
const _file = (FileAttachment) => FileAttachment("IBdata").csv({typed: "auto"});
const _data = (file) => file.map(d => ({country: d.country, value: d.value}));
const _d3 = (require) => require("d3@6");
const _width = () => 250;
const _height = (width) => width;
const _color = (d3, data, mycolors) => d3.scaleOrdinal().domain(data.map(d => d.value)).range(mycolors);
const _format = (d3) => d3.format(",d");
// Newer Plot than the runtime's built-in one, for waffle marks and subtitles
const _Plot = () => import("https://cdn.jsdelivr.net/npm/@observablehq/plot@0.6.17/+esm");

export default function define(runtime, observer) {
  const main = runtime.module();
  const file = name => ({url: new URL(`./files/${encodeURIComponent(name)}`, import.meta.url), mimeType: "text/csv"});
  const files = new Map(["IBdata", "average_math - Sheet1.csv", "math_gp_SL_pivoted_cleaned.csv"].map(n => [n, file(n)]));
  main.builtin("FileAttachment", runtime.fileAttachments(name => files.get(name)));

  // Visible cells, in page order
  main.variable(observer()).define(["md"], _1);
  main.variable(observer()).define(["md"], _2);
  main.variable(observer()).define(["md"], _3);
  main.variable(observer()).define(["md"], _30);
  main.variable(observer("chart2")).define("chart2", ["pack","data","d3","width","height","format","DOM","color"], _chart2);
  main.variable(observer()).define(["md"], _34);
  main.variable(observer()).define(["Plot","file2"], _4);
  main.variable(observer()).define(["md"], _35);
  main.variable(observer("viewof sl_data")).define("viewof sl_data", ["Inputs"], _viewof_sl_data);
  main.variable(observer()).define(["Plot","mycolors","sldata","sl_data"], _9);

  // Hidden helper cells
  main.variable().define("sl_data", ["Generators", "viewof sl_data"], (G, v) => G.input(v));
  main.variable().define("sldata", ["FileAttachment"], _sldata);
  main.variable().define("file2", ["FileAttachment"], _file2);
  main.variable().define("mycolors", _mycolors);
  main.variable().define("pack", ["d3","width","height"], _pack);
  main.variable().define("file", ["FileAttachment"], _file);
  main.variable().define("data", ["file"], _data);
  main.variable().define("d3", ["require"], _d3);
  main.variable().define("width", _width);
  main.variable().define("height", ["width"], _height);
  main.variable().define("color", ["d3","data","mycolors"], _color);
  main.variable().define("format", ["d3"], _format);
  main.variable().define("Plot", _Plot);
  return main;
}
