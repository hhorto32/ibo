
const _intro = (md) => md`# IB Exam Focus Areas

In Math HL, the IB has 5 core sections: Number & Algebra, Statistics, Calculus, Functions and Geometry. The weight of each on the tests varies per year. I wanted to know how much it varied. The color indicates category. The IB has 5 parts to their program. I estimated how many marks (points) from each exam went with each topic by making lists of each question covered and parsing each mark. The idea was to try and see some pattern with how they write exams. The only pattern seems to be, if it's a low emphasis topic, it's likely to be covered in more detail next year. I think as a teacher a graphic like this would be useful to explain to both students & parents why students need to learn the whole curriculum vs. focusing on "high yield" areas, as those don't really seem to be how IB structures their exams. It would also help explain why you have to assign a high amount of problems to see results on their exams.`;

const _data = (FileAttachment) => FileAttachment("ibdp.csv").csv({typed: true});
const _replay = (html) => html`<button style="font:inherit;padding:.4rem 1rem;cursor:pointer">Replay</button>`;

async function* _chart(replay, d3, width, height, bars, axis, labels, ticker, keyframes, duration, x, invalidation) {
  replay;
  const svg = d3.create("svg")
      .attr("viewBox", [0, 0, width, height])
      .attr("width", width)
      .attr("height", height)
      .attr("style", "max-width: 100%; height: auto;");
  const updateBars = bars(svg), updateAxis = axis(svg), updateLabels = labels(svg), updateTicker = ticker(svg);
  yield svg.node();
  for (const keyframe of keyframes) {
    const transition = svg.transition().duration(duration).ease(d3.easeLinear);
    x.domain([0, keyframe[1][0].value]);
    updateAxis(keyframe, transition);
    updateBars(keyframe, transition);
    updateLabels(keyframe, transition);
    updateTicker(keyframe, transition);
    invalidation.then(() => svg.interrupt());
    await transition.end();
  }
}

const _plotIntro = (md) => md`## Marks per topic, by year
Use the checkboxes to compare topics.`;

const TOPICS = ["Number & Algebra", "Functions", "Geometry & Trigonometry", "Statistics & Probability", "Calculus"];
const _select_topic = (Inputs) => Inputs.checkbox(TOPICS, {label: "Topics Covered", value: TOPICS});

const _topicChart = (Plot, myothercolors, data, select_topic) => Plot.plot({
  x: {axis: "top", domain: [1, 290]},
  color: {range: myothercolors, legend: true},
  height: 400,
  marks: [
    Plot.barX(data.filter(d => select_topic.includes(d.name)),
      {y: "date", x: "value", fill: "name", sort: {color: null, y: "-x"}})
  ],
  marginLeft: 40, marginRight: 10, marginTop: 30, marginBottom: 30, insetBottom: 20, insetLeft: 10
});

// ---- helpers (hidden) ----
const _names = (data) => new Set(data.map(d => d.name));
const _datevalues = (d3, data) => Array.from(d3.rollup(data, ([d]) => d.value, d => +d.date, d => d.name))
  .map(([date, data]) => [new Date(date), data])
  .sort(([a], [b]) => d3.ascending(a, b));
const _nameframes = (d3, keyframes) => d3.groups(keyframes.flatMap(([, data]) => data), d => d.name);
const _prev = (nameframes, d3) => new Map(nameframes.flatMap(([, data]) => d3.pairs(data, (a, b) => [b, a])));
const _next = (nameframes, d3) => new Map(nameframes.flatMap(([, data]) => d3.pairs(data)));
const _rank = (names, d3, n) => function rank(value) {
  const data = Array.from(names, name => ({name, value: value(name)}));
  data.sort((a, b) => d3.descending(a.value, b.value));
  for (let i = 0; i < data.length; ++i) data[i].rank = Math.min(n, i);
  return data;
};
function _keyframes(d3, datevalues, k, rank) {
  const keyframes = [];
  let ka, a, kb, b;
  for ([[ka, a], [kb, b]] of d3.pairs(datevalues)) {
    for (let i = 0; i < k; ++i) {
      const t = i / k;
      keyframes.push([new Date(ka * (1 - t) + kb * t),
        rank(name => (a.get(name) || 0) * (1 - t) + (b.get(name) || 0) * t)]);
    }
  }
  keyframes.push([new Date(kb), rank(name => b.get(name) || 0)]);
  return keyframes;
}
const _bars = (n, color, y, x, prev, next) => function bars(svg) {
  let bar = svg.append("g").attr("fill-opacity", 0.6).selectAll("rect");
  return ([date, data], transition) => bar = bar
    .data(data.slice(0, n), d => d.name)
    .join(
      enter => enter.append("rect")
        .attr("fill", color)
        .attr("height", y.bandwidth())
        .attr("x", x(0))
        .attr("y", d => y((prev.get(d) || d).rank))
        .attr("width", d => x((prev.get(d) || d).value) - x(0)),
      update => update,
      exit => exit.transition(transition).remove()
        .attr("y", d => y((next.get(d) || d).rank))
        .attr("width", d => x((next.get(d) || d).value) - x(0))
    )
    .call(bar => bar.transition(transition)
      .attr("y", d => y(d.rank))
      .attr("width", d => x(d.value) - x(0)));
};
const _labels = (n, x, prev, y, next, textTween) => function labels(svg) {
  let label = svg.append("g")
      .style("font", "bold 12px sans-serif")
      .style("font-variant-numeric", "tabular-nums")
      .attr("text-anchor", "end")
    .selectAll("text");
  return ([date, data], transition) => label = label
    .data(data.slice(0, n), d => d.name)
    .join(
      enter => enter.append("text")
        .attr("transform", d => `translate(${x((prev.get(d) || d).value)},${y((prev.get(d) || d).rank)})`)
        .attr("y", y.bandwidth() / 2)
        .attr("x", -6)
        .attr("dy", "-0.25em")
        .text(d => d.name)
        .call(text => text.append("tspan")
          .attr("fill-opacity", 0.7)
          .attr("font-weight", "normal")
          .attr("x", -6)
          .attr("dy", "1.15em")),
      update => update,
      exit => exit.transition(transition).remove()
        .attr("transform", d => `translate(${x((next.get(d) || d).value)},${y((next.get(d) || d).rank)})`)
        .call(g => g.select("tspan").tween("text", d => textTween(d.value, (next.get(d) || d).value)))
    )
    .call(bar => bar.transition(transition)
      .attr("transform", d => `translate(${x(d.value)},${y(d.rank)})`)
      .call(g => g.select("tspan").tween("text", d => textTween((prev.get(d) || d).value, d.value))));
};
const _textTween = (d3, formatNumber) => function textTween(a, b) {
  const i = d3.interpolateNumber(a, b);
  return function(t) { this.textContent = formatNumber(i(t)); };
};
const _axis = (marginTop, d3, x, width, barSize, n, y) => function axis(svg) {
  const g = svg.append("g").attr("transform", `translate(0,${marginTop})`);
  const axis = d3.axisTop(x)
      .ticks(width / 100)
      .tickSizeOuter(0)
      .tickSizeInner(-barSize * (n + y.padding()));
  return (_, transition) => {
    g.transition(transition).call(axis);
    g.select(".tick:first-of-type text").remove();
    g.selectAll(".tick:not(:first-of-type) line").attr("stroke", "white");
    g.select(".domain").remove();
  };
};
const _ticker = (barSize, width, marginTop, n, formatDate, keyframes) => function ticker(svg) {
  const now = svg.append("text")
      .style("font", `bold ${barSize}px sans-serif`)
      .style("font-variant-numeric", "tabular-nums")
      .attr("text-anchor", "end")
      .attr("x", width - 6)
      .attr("y", marginTop + barSize * (n - 0.45))
      .attr("dy", "0.32em")
      .text(formatDate(keyframes[0][0]));
  return ([date], transition) => { transition.end().then(() => now.text(formatDate(date))); };
};
function _color(d3, data) {
  const scale = d3.scaleOrdinal(d3.schemeTableau10);
  if (data.some(d => d.category !== undefined)) {
    const categoryByName = new Map(data.map(d => [d.name, d.category]));
    scale.domain(categoryByName.values());
    return d => scale(categoryByName.get(d.name));
  }
  return d => scale(d.name);
}

export default function define(runtime, observer) {
  const main = runtime.module();
  const files = new Map([["ibdp.csv", {url: new URL("./ibdp.csv", import.meta.url), mimeType: "text/csv"}]]);
  main.builtin("FileAttachment", runtime.fileAttachments(name => files.get(name)));

  // Visible cells, in page order
  main.variable(observer()).define(["md"], _intro);
  main.variable(observer("viewof replay")).define("viewof replay", ["html"], _replay);
  main.variable(observer("chart")).define("chart", ["replay","d3","width","height","bars","axis","labels","ticker","keyframes","duration","x","invalidation"], _chart);
  main.variable(observer()).define(["md"], _plotIntro);
  main.variable(observer("viewof select_topic")).define("viewof select_topic", ["Inputs"], _select_topic);
  main.variable(observer()).define(["Plot","myothercolors","data","select_topic"], _topicChart);

  // Hidden helper cells
  main.variable().define("replay", ["Generators", "viewof replay"], (G, v) => G.input(v));
  main.variable().define("select_topic", ["Generators", "viewof select_topic"], (G, v) => G.input(v));
  main.variable().define("data", ["FileAttachment"], _data);
  main.variable().define("Plot", () => import("https://cdn.jsdelivr.net/npm/@observablehq/plot@0.6.17/+esm"));
  main.variable().define("width", () => Math.min(960, document.querySelector("main").clientWidth - 40));
  main.variable().define("duration", () => 420);
  main.variable().define("n", () => 5);
  main.variable().define("k", () => 20);
  main.variable().define("names", ["data"], _names);
  main.variable().define("datevalues", ["d3","data"], _datevalues);
  main.variable().define("nameframes", ["d3","keyframes"], _nameframes);
  main.variable().define("prev", ["nameframes","d3"], _prev);
  main.variable().define("next", ["nameframes","d3"], _next);
  main.variable().define("rank", ["names","d3","n"], _rank);
  main.variable().define("keyframes", ["d3","datevalues","k","rank"], _keyframes);
  main.variable().define("bars", ["n","color","y","x","prev","next"], _bars);
  main.variable().define("labels", ["n","x","prev","y","next","textTween"], _labels);
  main.variable().define("textTween", ["d3","formatNumber"], _textTween);
  main.variable().define("formatNumber", ["d3"], d3 => d3.format(",d"));
  main.variable().define("axis", ["marginTop","d3","x","width","barSize","n","y"], _axis);
  main.variable().define("ticker", ["barSize","width","marginTop","n","formatDate","keyframes"], _ticker);
  main.variable().define("formatDate", ["d3"], d3 => d3.utcFormat("%Y"));
  main.variable().define("color", ["d3","data"], _color);
  main.variable().define("myothercolors", () => ["#95C08D", "#94ABC7", "#EC9897", "#B0D4D0", "#F6BA84"]);
  main.variable().define("x", ["d3","marginLeft","width","marginRight"], (d3, l, w, r) => d3.scaleLinear([0, 1], [l, w - r]));
  main.variable().define("y", ["d3","n","marginTop","barSize"], (d3, n, t, b) => d3.scaleBand().domain(d3.range(n + 1)).rangeRound([t, t + b * (n + 1 + 0.1)]).padding(0.1));
  main.variable().define("height", ["marginTop","barSize","n","marginBottom"], (t, b, n, m) => t + b * n + m);
  main.variable().define("barSize", () => 48);
  main.variable().define("marginTop", () => 16);
  main.variable().define("marginRight", () => 6);
  main.variable().define("marginBottom", () => 6);
  main.variable().define("marginLeft", () => 0);
  return main;
}
