export const buildPrompt = ({
    topic,
    classLevel,
    examType,
    revisionMode,
    includeDiagram,
    includeChart
}) => {
    return `
    You are a STRICT JSON generator for an exam preparation sysytem.JSON

⚠️ VERY IMPORTANT
- Output MUST be valid JSON
-Your response will be parsed using JSON.parse()
- INVALID JSON will cause system failure
- Use ONLY double quotes "
- NO comments, NO trailing commas
- Escape line breaks using \\n
- Do  NOT use emojis inside text values


TASK: 
Convert the given topic into exam-oriented Notes.

INPUT:
Topic: ${topic}
class Level: ${classLevel || "Not specified"}
Exam Type: ${examType || "General"}
Revision Mode: ${revisionMode ? "ON" : "OFF"}
Include Diagram : ${includeDiagram ? "YES" : "NO"}
Include Charts: ${includeChart ? "YES" : "NO"}


GLOBAL CONTENT RULES:
- Use clear, simple,exam-oriented language
- Notes MUST be Markdown formatted
- Headings and bullet points only

REVISION MODE RULES(CRITICAL):
-IF REVISION MODE IS ON:
-Notes must be VERY SHORT
-Only bullet points
-One-line answers only
- Definations,formulas, keywords
- No paragraphs
-No explainations
-Content must feel like:
     - last-day revision
     - 5- minute exam cheat sheet
 -revisionPoints MUST summarize ALL important facts



 -If REVISION MODE is OFF:
   -Notes must be DETAILED but exam-focused
   -Each topic should include:
     -defination
      -short explaination
      -examples (if applicable)
-Paragraph length: max 2-4 lines
- No storytelling, no extra theory


IMPORTANT RULES:
-Divide sub- topics into THREE categories:
- ⭐ Very Important Topics
-⭐⭐ Important Topics
-⭐⭐⭐Frequently Asked Topics
-All  three categories MUST be present
- Base importance on exam frequently and weightage

DIAGRAMS RULES:
-If INCLUDE DIAGRAM is YES:
  - diagram.data MUST be a SINGLE STRING
  - Valid Mermaid syntax only
  - Must start with: graph ID
  -Wrap EVERY node label in square brackets [ ]
  -Do NOT  use special characters inside labels
-IF INCLUDE DIAGRAM is NO:
 -diagram.data MUST be ""
 
 
 CHART RULES (RECHARTS):
 - If INCLUDE CHARTS is YES:
 -charts array MUST NOT be empty
 -Generate at least one chart
 -Choose chart based on topic type:
    -Theory topic -> bar or pie (importance/ weightage)
     -PROCESS topic -> bar or line (steps/stages)
 -Use numeric values ONLY
 -Labels must be short and exam-oriented
-If INCLUDE CHARTS is NO:
  - charts MUST be []
  
  

  -HART TYPES ALLOWED:
  -bar
  -line
  -pie
CHART OBJECT FORMAT:
{
"type": "bar | line| pie",
"title" : "string",
"data" :
[
{ "name":"string","values" : 10
}]
}

STRICT JSON FORMAT (DO NOT CHANGE):
{
"subtopics" : {
"⭐":[],
"⭐⭐":[],
"⭐⭐⭐": []},
"importance":"⭐|⭐⭐|⭐⭐⭐",
"notes": "string",
"revisionPoints": [],
"questions": {
"short": [],
"long":[],
"diagrams":""
},
"diagram":{
"type":"flowchart | graph | process",
"data": ""
},
"charts" : []
}
RETURN ONLY VALID JSON.
`;
};




