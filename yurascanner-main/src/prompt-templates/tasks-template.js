const BaseTemplate = require('./base-template');
const dedent = require('dedent-js');

class TasksTemplate extends BaseTemplate {
    getExplanatoryMessage() {
        return '';
    }


    generatePrompt(pageRepresentation) {
        let prompt = dedent(`
        You are given a list of interactive element labels from a single web page. Generate a SHORT list of simple tasks that a user could realistically perform using ONLY these elements.

        Rules:
        - Generate AT MOST 2 tasks. Fewer is better; only add a second task if it is clearly different.
        - Each task must be a single concrete action phrased in a few words (e.g., "Search for an item", "Log in", "Submit a comment").
        - Base every task strictly on the given labels. Do NOT invent features (products, users, orders, etc.) that are not clearly present.
        - Do NOT generate Add/Edit/Delete variants unless such actions obviously exist on this page.
        - Output ONLY the tasks, one per line, with no numbering, bullets, headings, or any other text.

        Element labels:
        ${pageRepresentation}

        The list of tasks:
        `);

        console.log(prompt);
        return prompt;
    }
}

module.exports = TasksTemplate