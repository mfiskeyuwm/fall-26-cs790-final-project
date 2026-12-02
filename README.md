# Fall CS790 Final Project: Extending Yurascanner to Support Stray Input Scanning.

## Description
This project extends the functionality of [Yurascanner](https://github.com/pixelindigo/yurascanner) from the paper 
[YURASCANNER: Leveraging LLMs for Task-driven Web App Scanning](https://www.ndss-symposium.org/wp-content/uploads/2025-388-paper.pdf) (Stafeev et al., 2025).
Yurascanner only supports the scanning and XSS exploitation of input elements **within** form elements.
My contribution allows for the scanning and XSS exploitation of stray inputs as well.

Note: Like Yurascanner's effective but not perfect ability to find and exploit forms, it is not guaranteed that all stray inputs on a website will be found and exploited.

## Installation and Setup
1. Create a .env file with the value `OPENAI_API_KEY={key}` inside of the yurascanner-main folder.
2. Execute `npm install` inside of the yurascanner-main folder.
3. Execute `docker compose up` in the main project file to get the [simple-xss-exploit](https://github.com/PrasoonPratham/Simple-XSS-exploit-example) website running on an nginx alpine image.

## Usage
This implementation relies on the `--autotask` tag to function properly, so be sure to include it when running the application.
I additionally extended Yurascanner to support `--gpt5` since the models included in the original paper have since been deprecated.
I provided a launch.json which you can run it with (inside the .vscode folder), otherwise, in the yurascanner-main folder, run:

```bash
node src/main.js http://localhost:8080 --autotask --gpt5
```
(Change the port if it is being used by another application)
