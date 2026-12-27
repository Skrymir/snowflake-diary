# Snowflake diary

Draw a path through a winter cloud, or type a name, and grow the snowflake that weather would make.

A static page with no build step. To run it locally:

    python3 -m http.server

then open http://localhost:8000.

- `sim.js`: the snow crystal model, after Gravner and Griffeath's [Modeling snow crystal growth II](https://mk.bcgsc.ca/snowflakes/paper/modeling-snow-crystal-growth-2.pdf)
- `falls.js`: how temperature and humidity set the model, and the six example falls
- `index.html`: the page, chart and crystal drawing
