function _1(md){return(
md`# D3 Advanced`
)}

function _2(md){return(
md`## Simple single circle animation

Now that you have gotten a foundational understanding of how D3 can be put together, let's look at some more fun pieces of D3. One of the features of D3 is the ease of things like animations, transitions, and zooming and panning. These can be paired with things like inputs, selections, searches, and so on the create more complex and hopefully engaging visualizations.

Let's start with understanding the basics of the D3 animation syntax with a simple circle. Copy of type the code below into your own notebook.`
)}

function _circleExample(d3)
{
const height = 250;
const width = 250;
  
  const svg = d3.create("svg")
  .attr("width", width)
  .attr("height", height)
  
const circle = svg.append("circle")
  .attr("cx", width / 2)
  .attr("cy", height / 2)
  .attr("r", Math.floor(Math.random() * 50))
  .attr("fill", "blue");

circle
  .transition()
    .attr("cx", 25 / Math.random())
    .attr("cy", 25 / Math.random())
    .attr("r", Math.random() * 50)
    .attr("fill", "orange")
  .duration(1500)
  .delay(500);
    
return svg.node();
  
}


function _4(md){return(
md`The key animation components in the code above is in the last code block that connects a _transition_ to the circle created above. 

_Transitions_ simply enable the smooth and continuous change from the beginning state of a visualization to a different ending state. Without transitions changes would happen suddenly, often jarringly. 

In D3, transitions are especially good at working on _attr()_ and _style()_ elements. See if you can figure out what is happening in the _transition_ code block.  
`
)}

function _5(md){return(
md`## Stacked animations`
)}

function _6(md){return(
md`In D3 we can use transitions to control the flow and timing of visualization, especially in conjunction with the heavier work of _entering_, _updating_, and _exiting_. Let's make a simple animation where we control the timing and spacing of the circles entering into the screen. 

Copy the two code blocks below (and let me know if you can't access the numbers file) and run the cells.`
)}

function _numbers(FileAttachment){return(
FileAttachment("numbers.csv").csv({"typed": true})
)}

function _8(numbers,d3)
{
const height = 250;
const width = 250;
const data = numbers;
  
const svg = d3.create("svg")
  .attr("width", width * data.length)
  .attr("height", height)
  
const circle = svg.selectAll("circle")
  .data(data)
  .join("circle")
    .attr("cx", (d, i) => 75 * i + 50)
    .attr("cy", 125)
    .attr("r", 0)
    .attr("fill", "blue");

circle
  .transition()
    .attr("fill", "orange")
    .attr("r", 20)
  .duration(2500)
  .delay((d, i) => i * 500);
    
return svg.node();
  
}


function _9(md){return(
md`As you can see, we are using the placeholder _numbers_ data and joining to the create the circles. The attribute to note is _cx_, takes _d_ as the value and _i_ as the position within the data array. Here we are saying that the circle x position starts at 75 pixels, and then multiply that starting position by the index position and add 50 more pixels for spacing. Go ahead and change some of the values and see how things change.

You should also notice that when creating the circles we start the _r_ at 0. That's because we want it to fade in and grow, so need to start it from 0. 

Finally, we add a transition to the circle elements that represent the end state of the transition. Notice how the _r_ attribute is now 20, and that the _delay()_ function takes the _d_ and _i_ elements from the data set and multiplies the index position by 500 milliseconds. This is what makes one circle fade in after the other. 

Again go ahead and play around with changing the values such as the delay and duration times, or any of the attributes, and see what happens.

`
)}

function _10(md){return(
md`## Stacking Transitions`
)}

function _11(md){return(
md`Like most things in D3, we can stack on thing onto the other. With animations, we can stack transtions so that once one transition has completed another begins. Copy the code below and run the cell.`
)}

function _12(d3)
{
const height =  250;
const width = 250;

const svg = d3.create("svg")
  .attr("height", height)
  .attr("width", width);

const rect = svg.append("rect")
  .attr("height", height / 2)
  .attr("width", width / 2)
  .attr("x", 125 / 2)
  .attr("y", 125 / 2)
  .attr("fill", "tomato")

rect
  .transition()
    .attr("x", 125)
    .duration(2500)
.transition()
    .attr("y", 125)
    .duration(500)
.transition()
    .attr("fill", "darkgreen")
    .duration(1250)
    .delay(1500);
  
return svg.node();
  
}


function _13(md){return(
md`You see how in appending transitions to the rectangle one after the other stacks the animations to fire once the previous one has finished. Go ahead a take a minute to practice adjusting the stacked transitions. `
)}

function _14(md){return(
md`Now most of the time we want a transition (or series of) to fire at a specific moment, especially in regards to a user event. To control the stacked animation above, let's attach it to a button that fires it when the button is clicked. Copy the below cell and run.`
)}

function _15(d3,html)
{
const height =  250;
const width = 250;

const svg = d3.create("svg")
  .attr("height", height)
  .attr("width", width);

const rect = svg.append("rect")
  .attr("height", height / 2)
  .attr("width", width / 2)
  .attr("x", 125 / 2)
  .attr("y", 125 / 2)
  .attr("fill", "tomato")

function animate() {
  rect
  .attr("x", 125 / 2)
  .attr("y", 125 / 2)
  .attr("fill", "tomato")
    .transition()
    .attr("x", 125)
    .duration(2500)
  .transition()
    .attr("y", 125)
    .duration(500)
  .transition()
    .attr("fill", "darkgreen")
    .duration(1250)
    .delay(1500);
  }

//when you see backticks `` like this it is to put HTML elements into the JavaScript code
const playButton = html`<button>Play animation</button>`; 

playButton.onclick = () => rect.call(animate());

//The ${} is a way to insert the JavaScript back into the template literal above
return html`<div>${playButton}${svg.node()}</div>` 
}


function _16(md){return(
md`We haven't changed any of the animation or code from the above example, but we have moved it into a separate function called **_animate_**. Why? Because we need to put it into a container so that it executes when called. We then attach an _onclick_ event handler to the button that, when clicked, attaches the animate function to the rectangle via the _call()_ function. This is a lot written out, but by looking at the code you can see what is happening and it is pretty straightforward.`
)}

function _17(md){return(
md`## Zooming and Panning`
)}

function _18(md){return(
md`Now let's add play with adding the D3 zoom and pan functioning. Copy the code below and run the cell.`
)}

function _19(numbers,d3,html)
{ 

const data = numbers;
  
const svg = d3.create("svg")
  .attr("width", 500 * data.length)
  .attr("height", 100);

//creating a Zoom layer that groups everything together
const zoomLayer = svg.append("g");      

//this is the same as not having the line above and writing const zoomLayer = svg.selectAll("circle")...  
zoomLayer.selectAll("circle")
  .data(data)
  .join("circle")
    .attr("cx", (d, i) => 50 * i + 85)
    .attr("cy", 50)
    .attr("r", 20)
    .attr("fill", "orange");
  
const zoom = d3.zoom()
  .duration(1000)
  .scaleExtent([0.5, 8])              // determines how far out and in the user can zoom
  .on("zoom", event => zoomLayer      // this "holds" the zoomed and panned in view
      .attr("transform", event.transform)); //"transform" is an SVG attribute

//call is a function used to call a function on a selection, here call "svg" and run "zoom" on it. Our zoom function does nothing until it is called.
svg.call(zoom);

const resetButton = html`<button>Reset zoom</button>`;

resetButton.onclick = () => {
  svg.transition()
    .duration(1000)
    .call(zoom.transform, d3.zoomIdentity); //zoomIdentity is a value for no panning or zooming
};

return html`<div>${resetButton}${svg.node()}</div>`;   
}


function _20(md){return(
md`There is a lot more going on here than with the simple transitions, and there are a few new concepts and things to notice here. Let's look at them.

The first is we have created a variable _zoomLayer_ and grouped all the circles together and placed them there. It ensures that all the circles move together. It's simply a new layer on the invisible SVG container.

The second is that we crate a new variable called _zoom_ that takes the _d3.zoom_ function, which does all the heavy lifting with the zooming and panning. _d3.zoom_ has a number of methods attached to it, one which is _scaleExtent_ that determines the min and max values for zooming and panning. 

The third is _.on("zoom", event => zoomLayer_.... Think of this as telling D3 **when** and **what to do**. So in this case, when a zoom event occurs, transform the SVG according to the Zoom event. D3 is handling a lot of the zoom information under the hood, so it can be a bit confusing, but this is the gist. `
)}

function _21(md){return(
md`## More Complex Examples with D3`
)}

function _22(md){return(
md`Now that you are familiar with the basics of building D3 and now transitions and zooming/panning, let's put this all together into a few more complex visualizations, especially those that use relational, hierarchical, and geographic data. 

Like last week, there is going to be a fair bit of code you have not seen before to get the visualization to run. Explaining every line would take more time than we have class for. So don't worry too much if you don't understand everything right away. Just follow along as best you can and see if you can figure out how the overall pieces fit together.`
)}

function _23(md){return(
md`## # 1: Network Visualization

Let's start by building a small bespoke network visualization. Network visualizations are graph visualizations that connect nodes through links. To connect them, we need two kinds of nodes: a _source_ and a _target_, and connect them from one to the other via _links_. 

I have a simple placeholder example of arbitrary graph data below. Copy the cell and run it.`
)}

function _graphData(){return(
{
  nodes: [
    { id: "Ana", group: 1 }, { id: "Ben", group: 1 }, { id: "Cai", group: 1 }, { id: "Dee", group: 1 },
    { id: "Eli", group: 2 }, { id: "Fay", group: 2 }, { id: "Gus", group: 2 }, { id: "Hal", group: 2 },
    { id: "Ivy", group: 3 }, { id: "Jon", group: 3 }, { id: "Kim", group: 3 }, { id: "Lou", group: 3 },
    { id: "Max", group: 4 }, { id: "Nia", group: 4 }, { id: "Oto", group: 4 }, { id: "Pia", group: 4 }
  ],
  links: [
    { source: "Ana", target: "Ben" }, { source: "Ana", target: "Cai" }, { source: "Ana", target: "Dee" },
    { source: "Ben", target: "Cai" }, { source: "Cai", target: "Dee" },
    { source: "Eli", target: "Fay" }, { source: "Eli", target: "Gus" }, { source: "Fay", target: "Hal" },
    { source: "Gus", target: "Hal" }, { source: "Eli", target: "Hal" },
    { source: "Ivy", target: "Jon" }, { source: "Ivy", target: "Kim" }, { source: "Jon", target: "Lou" },
    { source: "Kim", target: "Lou" },
    { source: "Max", target: "Nia" }, { source: "Max", target: "Oto" }, { source: "Nia", target: "Pia" },
    { source: "Oto", target: "Pia" }, { source: "Max", target: "Pia" },
    { source: "Ana", target: "Eli" }, { source: "Dee", target: "Ivy" }, { source: "Hal", target: "Max" },
    { source: "Lou", target: "Max" }, { source: "Cai", target: "Kim" }
  ]
}
)}

function _25(md){return(
md`Now go ahead and copy the code below, run it, and you should see a simple network visualization that you can zoom in and out of, grab, move, and pan. `
)}

function _26(graphData,d3,invalidation)
{

const width = 700;
const height = 450;

//Load nodes and links as seperate variables
const nodes = graphData.nodes;
const links = graphData.links;

//The simulation or physics engine using the D3.forceSimulation layout to calculate the layour - no drawing yet, just positioning.
const simulation = d3.forceSimulation(nodes)
  .force("link", d3.forceLink(links).id(d => d.id).distance(80))  // links pull together
  .force("charge", d3.forceManyBody().strength(-200))             // everyone pushes everyone apart
  .force("center", d3.forceCenter(width / 2, height / 2));        // keep the group in the middle

//Now we create the SVG
const svg = d3.create("svg")
  .attr("width", width)
  .attr("height", height)
  .style("font", "14px sans-serif");

//Then create group everything together that will go on the SVG onto a zoomLayer  
const zoomLayer = svg.append("g");

//And create the Zoom itself, same way as before
const zoom = d3.zoom()
  .scaleExtent([0.5, 4])
  .on("zoom", event => zoomLayer.attr("transform", event.transform));

//Call the Zoom onto the SVG so it is always running
svg.call(zoom);

//Now we draw the nodes and links.
  
//First create a color scale for the nodes
const color = d3.scaleOrdinal(d3.schemeTableau10);

//Then draw the lines/links. Remember we're drawing everything on the zoomLayer not the initial SVG.
const line = zoomLayer.selectAll("line") //
  .data(links)
  .join("line")
    .attr("stroke", "#aaa")
    .attr("stroke-width", 2);

//Then draw the circles/nodes
const circle = zoomLayer.selectAll("circle")
  .data(nodes)
  .join("circle")
    .attr("r", 0)                          // Start again with no size so we can animate it
    .attr("fill", d => color(d.group))     // Associate each group with a color from the color scale 
    .style("cursor", "grab");

//Create a stacked animation for when the nodes appear
circle
  .transition()                      
    .delay((d, i) => i * 50)
    .duration(500)
    .attr("r", 15);

//Show the names associated with the nodes
const label = zoomLayer.selectAll("text")
  .data(nodes)
  .join("text")
    .attr("pointer-events", "none")        // so we don't grab text
    .text(d => d.id);

//This is likely confusing, but it is calculating new positions of nodes and links when they are moved. A "tick" is everytime something changes. 
simulation.on("tick", () => {
    line
      .attr("x1", d => d.source.x)
      .attr("y1", d => d.source.y)
      .attr("x2", d => d.target.x)
      .attr("y2", d => d.target.y);
    circle
      .attr("cx", d => d.x)
      .attr("cy", d => d.y);
    label
      .attr("x", d => d.x + 18)
      .attr("y", d => d.y + 5);
  });

//Creating three dragging functions so nodes are grabbable. First is when to start and "fire up" the nodes so they move (this is what alphaTarget() does)
  function dragStart(event) {
    simulation.alphaTarget(0.5).restart();
  }

//Second is where to move to  
  function dragMove(event) {
    event.subject.fx = event.x;              // fx and fy pin the node to the mouse
    event.subject.fy = event.y;
  }

//Third is stopping the drag  
  function dragEnd(event) {
    simulation.alphaTarget(0);               // let the simulation settle down again
    event.subject.fx = null;                 // let go of the node
    event.subject.fy = null;
  }

//Calling all three drag functions on the circle using the call and d3.drag methods  
circle.call(d3.drag()
      .on("start", dragStart)
      .on("drag", dragMove)
      .on("end", dragEnd));

// stop the simulation if this cell runs again
invalidation.then(() => simulation.stop());

return svg.node();
}


function _27(md){return(
md`Ok, that contained a lot of new information, much of it very specific for network graphs. But you can probably understand most of what is going on now, and that's not nothing! You are at the point where you could see this and reverse engineer much of it (as per Mike Bostock).`
)}

function _28(md){return(
md`## #2: Maps

Let's try something else and work with some geographic data. D3 handles geographic data very well. While it is not at the level of using ArcGIS or anything like that, you can create many interesting things with some geodata.

Copy and run the two cells below. These contain country boundary information we'll use to build the map.`
)}

function _world(d3){return(
d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
)}

function _countries(topojson,world){return(
topojson.feature(world, world.objects.countries)
)}

function _map(d3,countries,html)
{

const width = 800;
const height = 420;

//First we select a geographic projection
const projection = d3.geoNaturalEarth1()
    .fitSize([width, height], { type: "Sphere" });

//Then we calculate the country outlines using d3.geoPath - no drawing yet
const path = d3.geoPath(projection);

//Create the SVG
const svg = d3.create("svg")
    .attr("width", width)
    .attr("height", height)
    .style("background", "lightblue")       // change color if you want to make it look like an ocean
    .style("font", "13px sans-serif");

//Create zoom layer where everything goes
const zoomLayer = svg.append("g");

//Create zoom
const zoom = d3.zoom()
    .scaleExtent([1, 8])
    .on("zoom", event => zoomLayer.attr("transform", event.transform));
  
//Call zoom on SVG so always running
svg.call(zoom);

//This is where we draw the outlines of each country
const country = zoomLayer.selectAll("path")
  .data(countries.features)
  .join("path")
    .attr("d", path)
    .attr("fill", "#b9c9a8")
    .attr("stroke", "white")
    .attr("stroke-width", 0.5)
    .attr("vector-effect", "non-scaling-stroke")   // borders stay thin when zoomed in
    .attr("opacity", 0);                           // start invisible

//Make map fade it
country.transition()                               
      .duration(1000)
      .attr("opacity", 1);

//Make so country changes on hover  
country
    .on("mouseover", 
        function () {
        d3.select(this)
          .transition()
          .duration(150)
          .attr("fill", "darkGreen");
    })
    .on("mouseout", 
        function () {
        d3.select(this)
          .transition()
          .duration(400)
          .attr("fill", "#b9c9a8");
    });


// Some hardcoded cities, placed with the projection just as an example. Longitude comes first, followed by latittude
const cities = [
    { name: "New York",  lon: -74.0,  lat: 40.7 },
    { name: "London",    lon: -0.1,   lat: 51.5 },
    { name: "Stockholm", lon: 18.1,   lat: 59.3 },
    { name: "Cairo",     lon: 31.2,   lat: 30.0 },
    { name: "Tokyo",     lon: 139.7,  lat: 35.7 },
    { name: "Rio",       lon: -43.2,  lat: -22.9 }
  ];

//Add cirlces for the cities data
zoomLayer.selectAll("circle")
    .data(cities)
    .join("circle")
      .attr("cx", d => projection([d.lon, d.lat])[0])   // [0] is the x…
      .attr("cy", d => projection([d.lon, d.lat])[1])   // …and [1] is the y
      .attr("r", 0)
      .attr("fill", "lightblue")
    .transition()                                       // the dots pop in after the map
      .delay((d, i) => 1000 + i * 200)
      .duration(400)
      .attr("r", 5);

zoomLayer.selectAll("text")
    .data(cities)
    .join("text")
      .attr("x", d => projection([d.lon, d.lat])[0] + 8)
      .attr("y", d => projection([d.lon, d.lat])[1] + 4)
      .attr("pointer-events", "none")
      .text(d => d.name);

//A button that glides back to the whole world

const resetButton = html`<button>Show the whole world</button>`;

  resetButton.onclick = () => {
    svg.transition().duration(1000).call(zoom.transform, d3.zoomIdentity);
  };

  return html`<div>${resetButton}${svg.node()}</div>`;
}


function _32(md){return(
md`## #3: Zoomable Circle Pack

_Hopefully we have time for this one - but if we didn't get to it in class look at it for next week_

So we've made a far more complex data visualization with a network and a simple map. Now let's try to hierarchical data in the form of a circle pack chart.

Go ahead and copy the below cell with some goofy placeholding data.
`
)}

function _packData(){return(
{
  name: "Zoo",
  children: [
    { name: "Mammals", children: [
      { name: "Lions", value: 8 },
      { name: "Elephants", value: 5 },
      { name: "Giraffes", value: 6 },
      { name: "Zebras", value: 12 }
    ] },
    { name: "Birds", children: [
      { name: "Penguins", value: 20 },
      { name: "Parrots", value: 15 },
      { name: "Flamingos", value: 25 }
    ] },
    { name: "Reptiles", children: [
      { name: "Snakes", value: 9 },
      { name: "Turtles", value: 7 },
      { name: "Crocodiles", value: 3 }
    ] },
    { name: "Fish", children: [
      { name: "Sharks", value: 4 },
      { name: "Clownfish", value: 30 }
    ] }
  ]
}
)}

function _34(md){return(
md`Copy and run the code below. You should see this circle pack visualization.`
)}

function _35(d3,packData)
{

const width = 600;
const height = 600;

//Turn the data into a hierarchy using the D3 hierarchy function to prepare the data, and then add up the values. Each group's size becomes the total of everything inside it.
const root = d3.hierarchy(packData).sum(d => d.value);

//Use the pack layout gives every circle a centre (x, y) and a radius (r) - no drawing yet
const layout = d3.pack().size([width, height]).padding(8);

//Pass the layout the root variable
layout(root);

//Create SVG
  const svg = d3.create("svg")
      .attr("width", width)
      .attr("height", height)
      .style("font", "12px sans-serif");

//Zoomable layer and group all elements
const zoomLayer = svg.append("g");

//Create color scale using linear scale, so one circle per item. Groups are blue (darker = deeper); animals are white.
const color = d3.scaleLinear()
    .domain([0, 2])
    .range(["#e3ecf5", "#5b86b8"]);

//Draw circles
const circle = zoomLayer.selectAll("circle")
    .data(root.descendants())                         //descendants() flattens the data
    .join("circle")
      .attr("cx", d => d.x)
      .attr("cy", d => d.y)
      .attr("r", 0)                                   
      .attr("fill", d => d.children ? color(d.depth) : "white") //color by group depending on depth
      .attr("stroke", "#5b86b8")
      .attr("vector-effect", "non-scaling-stroke")    
      .style("cursor", "pointer");

// Set circle transitions
circle
  .transition()                                 
  .delay(d => d.depth * 400)
  .duration(600)
  .attr("r", d => d.r);

//Labels for the animals (the circles with no children)
  zoomLayer.selectAll("text")
    .data(root.leaves())
    .join("text")
      .attr("x", d => d.x)
      .attr("y", d => d.y + 4)
      .attr("text-anchor", "middle")
      .attr("pointer-events", "none")                 // let clicks reach the circle underneath
      .attr("opacity", 0)
      .text(d => d.data.name)
    .transition()                                     // fade in once the circles have grown
      .delay(1000)
      .duration(600)
      .attr("opacity", 1);

//Create ZoomTo function so on click zooms to clicked area
  function zoomTo(d) {
    const scale = 0.9 * width / (d.r * 2);            // how much bigger, so the circle fills 90% of the view
    const x = width / 2 - d.x * scale;                // how far to move it, so its center ends up
    const y = height / 2 - d.y * scale;               // in the middle of the view

    //putting transition in the function becuase only should fire here
    zoomLayer.transition()
        .duration(1000)
        .attr("transform", `translate(${x}, ${y}) scale(${scale})`);
  }

// click a circle to zoom in on it; click the big outer circle to zoom back out
  circle.on("click", (event, d) => zoomTo(d));

  return svg.node();
}


export default function define(runtime, observer) {
  const main = runtime.module();
  function toString() { return this.url; }
  const fileAttachments = new Map([
    ["numbers.csv", {url: new URL("./files/18b55f3032d70e27b3a021273f4e87b3b05c3aad86569b1abe68a93ff52eeba39a61c476027982241a8e40d2274f3880218ec241afe99f096086b7f0a19ad0b8.csv", import.meta.url), mimeType: "text/csv", toString}]
  ]);
  main.builtin("FileAttachment", runtime.fileAttachments(name => fileAttachments.get(name)));
  main.variable(observer()).define(["md"], _1);
  main.variable(observer()).define(["md"], _2);
  main.variable(observer("circleExample")).define("circleExample", ["d3"], _circleExample);
  main.variable(observer()).define(["md"], _4);
  main.variable(observer()).define(["md"], _5);
  main.variable(observer()).define(["md"], _6);
  main.variable(observer("numbers")).define("numbers", ["FileAttachment"], _numbers);
  main.variable(observer()).define(["numbers","d3"], _8);
  main.variable(observer()).define(["md"], _9);
  main.variable(observer()).define(["md"], _10);
  main.variable(observer()).define(["md"], _11);
  main.variable(observer()).define(["d3"], _12);
  main.variable(observer()).define(["md"], _13);
  main.variable(observer()).define(["md"], _14);
  main.variable(observer()).define(["d3","html"], _15);
  main.variable(observer()).define(["md"], _16);
  main.variable(observer()).define(["md"], _17);
  main.variable(observer()).define(["md"], _18);
  main.variable(observer()).define(["numbers","d3","html"], _19);
  main.variable(observer()).define(["md"], _20);
  main.variable(observer()).define(["md"], _21);
  main.variable(observer()).define(["md"], _22);
  main.variable(observer()).define(["md"], _23);
  main.variable(observer("graphData")).define("graphData", _graphData);
  main.variable(observer()).define(["md"], _25);
  main.variable(observer()).define(["graphData","d3","invalidation"], _26);
  main.variable(observer()).define(["md"], _27);
  main.variable(observer()).define(["md"], _28);
  main.variable(observer("world")).define("world", ["d3"], _world);
  main.variable(observer("countries")).define("countries", ["topojson","world"], _countries);
  main.variable(observer("map")).define("map", ["d3","countries","html"], _map);
  main.variable(observer()).define(["md"], _32);
  main.variable(observer("packData")).define("packData", _packData);
  main.variable(observer()).define(["md"], _34);
  main.variable(observer()).define(["d3","packData"], _35);
  return main;
}
