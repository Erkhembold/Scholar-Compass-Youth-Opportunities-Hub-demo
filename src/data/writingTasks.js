// IELTS Academic Writing practice prompts — original prompts and data, not
// reproduced from any real IELTS paper.
//
// type "task2": opinion/discussion essay (250+ words, 40 min).
// type "task1": describe data (150+ words, 20 min). The student sees a table
// (dataTable) or a drawn visual (visual: line, bar, pie, process, map); both are
// also converted to text for the AI evaluator (taskDataToText).
// All prompts are original practice material, never labelled as official.
// Task ids are stored with every saved assessment — never rename them.

export const WRITING_TASKS = [
  // ---- Task 2 ----
  {
    id: "writing-task-1",
    title: "Technology and Face-to-Face Communication",
    kind: "Opinion",
    prompt:
      "Some people believe that modern technology has made face-to-face communication between people less important than before. To what extent do you agree or disagree?",
    minWords: 250,
    type: "task2",
    suggestedMinutes: 40,
  },
  {
    id: "writing-task-2",
    title: "Studying Abroad",
    kind: "Discussion",
    prompt:
      "Some students choose to study entirely in their home country, while others choose to study abroad. Discuss both approaches and give your own opinion.",
    minWords: 250,
    type: "task2",
    suggestedMinutes: 40,
  },
  {
    id: "writing-task-3",
    title: "Traffic Congestion in Cities",
    kind: "Problem/Solution",
    prompt:
      "Traffic congestion is an increasing problem in many major cities around the world. What are the causes of this problem, and what measures could be taken to solve it?",
    minWords: 250,
    type: "task2",
    suggestedMinutes: 40,
  },
  {
    id: "writing-task-4",
    title: "Social Media and Young People",
    kind: "Advantages/Disadvantages",
    prompt:
      "Social media platforms have become a central part of daily life for many young people. Do the advantages of this outweigh the disadvantages?",
    minWords: 250,
    type: "task2",
    suggestedMinutes: 40,
  },
  {
    id: "writing-task-5",
    title: "Standardised Testing in Education",
    kind: "Opinion",
    prompt:
      "Some people think that standardised exams are the fairest way to assess a student's ability, while others believe they only measure how well a student can memorise information. Discuss both views and give your own opinion.",
    minWords: 250,
    type: "task2",
    suggestedMinutes: 40,
  },

  {
    id: "writing-task-6",
    title: "Working From Home",
    kind: "Advantages/Disadvantages",
    prompt:
      "More and more employees are choosing to work from home instead of travelling to an office. Do the advantages of this development outweigh the disadvantages?",
    minWords: 250,
    type: "task2",
    suggestedMinutes: 40,
  },
  {
    id: "writing-task-7",
    title: "Compulsory Community Service",
    kind: "Opinion",
    prompt:
      "Some people think that all school leavers should be required to do a period of unpaid community service before they start work or university. To what extent do you agree or disagree?",
    minWords: 250,
    type: "task2",
    suggestedMinutes: 40,
  },
  {
    id: "writing-task-8",
    title: "Why People Move to Cities",
    kind: "Two-part question",
    prompt:
      "In many countries, a growing number of young people are leaving rural areas to live in large cities. Why is this happening? Is this a positive or a negative development?",
    minWords: 250,
    type: "task2",
    suggestedMinutes: 40,
  },
  {
    id: "writing-task-9",
    title: "Funding for the Arts",
    kind: "Discussion",
    prompt:
      "Some people think that governments should spend public money on the arts, such as museums and theatres. Others believe this money should be used for services such as healthcare and education. Discuss both views and give your own opinion.",
    minWords: 250,
    type: "task2",
    suggestedMinutes: 40,
  },
  {
    id: "writing-task-10",
    title: "Plastic Waste",
    kind: "Problem/Solution",
    prompt:
      "The amount of plastic waste in the oceans and on land is growing every year. What problems does this cause, and what can individuals and governments do to reduce it?",
    minWords: 250,
    type: "task2",
    suggestedMinutes: 40,
  },
  {
    id: "writing-task-11",
    title: "Learning Foreign Languages Early",
    kind: "Two-part question",
    prompt:
      "Some people think children should start learning a foreign language at primary school rather than at secondary school. What are the benefits of starting early? Are there any disadvantages?",
    minWords: 250,
    type: "task2",
    suggestedMinutes: 40,
  },

  // ---- Task 1 (data description) ----
  {
    id: "writing-task1-libraries",
    type: "task1",
    title: "Weekly Visits to Three Libraries",
    kind: "Table",
    prompt:
      "The table shows the average number of weekly visits (in thousands) to three public libraries in one city in four different years. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    dataTable: {
      caption: "Average weekly visits to public libraries (thousands)",
      columns: ["Year", "Central", "Riverside", "Hillcrest"],
      rows: [
        ["2015", "12.4", "8.1", "5.2"],
        ["2018", "11.0", "9.6", "6.8"],
        ["2021", "7.5", "10.9", "9.4"],
        ["2024", "6.2", "12.3", "11.7"],
      ],
    },
    minWords: 150,
    suggestedMinutes: 20,
  },
  {
    id: "writing-task1-internet",
    type: "task1",
    title: "Household Internet Access by Region",
    kind: "Table",
    prompt:
      "The table shows the percentage of households with internet access in four regions of one country in 2010 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    dataTable: {
      caption: "Households with internet access (%)",
      columns: ["Region", "2010", "2020"],
      rows: [
        ["North", "42", "88"],
        ["South", "55", "93"],
        ["East", "31", "79"],
        ["West", "63", "96"],
      ],
    },
    minWords: 150,
    suggestedMinutes: 20,
  },
  {
    id: "writing-task1-budget",
    type: "task1",
    title: "How Students Spend Their Monthly Budget",
    kind: "Table",
    prompt:
      "The table shows how a typical university student spent their monthly budget in 2010 and in 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    dataTable: {
      caption: "Share of monthly student budget (%)",
      columns: ["Category", "2010", "2023"],
      rows: [
        ["Housing", "35", "41"],
        ["Food", "25", "22"],
        ["Transport", "12", "9"],
        ["Study materials", "10", "6"],
        ["Entertainment", "8", "12"],
        ["Other", "10", "10"],
      ],
    },
    minWords: 150,
    suggestedMinutes: 20,
  },
  {
    id: "writing-task1-teen-hours",
    type: "task1",
    title: "Teenagers' Daily Activities in Three Countries",
    kind: "Table",
    prompt:
      "The table shows the average number of hours per day that teenagers in three countries spend on selected activities. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    dataTable: {
      caption: "Average hours per day, teenagers aged 15–17 (selected activities only)",
      columns: ["Activity", "Country A", "Country B", "Country C"],
      rows: [
        ["Sleeping", "8.1", "8.6", "7.4"],
        ["School and homework", "7.2", "5.9", "8.8"],
        ["Screen leisure", "2.9", "3.8", "2.3"],
        ["Sport and exercise", "0.8", "1.2", "0.5"],
        ["Socialising", "1.6", "2.0", "1.1"],
      ],
    },
    minWords: 150,
    suggestedMinutes: 20,
  },
  {
    id: "writing-task1-shopping-line",
    type: "task1",
    title: "Online and In-Store Shopping",
    kind: "Line graph",
    prompt:
      "The line graph shows the share of purchases made online and in physical stores in one country between 2012 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual: {
      kind: "line",
      caption: "Share of all retail purchases (%)",
      yLabel: "%",
      xLabels: ["2012", "2014", "2016", "2018", "2020", "2022", "2024"],
      series: [
        { name: "In store", values: [88, 84, 79, 73, 58, 62, 60] },
        { name: "Online", values: [12, 16, 21, 27, 42, 38, 40] },
      ],
    },
    minWords: 150,
    suggestedMinutes: 20,
  },
  {
    id: "writing-task1-languages-bar",
    type: "task1",
    title: "Foreign Languages Studied at Three Schools",
    kind: "Bar chart",
    prompt:
      "The bar chart shows the number of students studying four foreign languages at three schools in 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual: {
      kind: "bar",
      caption: "Students studying each language, 2023",
      yLabel: "Students",
      xLabels: ["English", "Chinese", "Korean", "Russian"],
      series: [
        { name: "School A", values: [220, 90, 60, 40] },
        { name: "School B", values: [180, 140, 110, 30] },
        { name: "School C", values: [250, 60, 35, 75] },
      ],
    },
    minWords: 150,
    suggestedMinutes: 20,
  },
  {
    id: "writing-task1-energy-pie",
    type: "task1",
    title: "Sources of Electricity in 2000 and 2025",
    kind: "Pie charts",
    prompt:
      "The pie charts show the sources of electricity in one country in 2000 and in 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual: {
      kind: "pie",
      caption: "Share of electricity generated (%)",
      charts: [
        {
          title: "2000",
          slices: [
            { label: "Coal", value: 52 },
            { label: "Gas", value: 24 },
            { label: "Hydro", value: 14 },
            { label: "Nuclear", value: 8 },
            { label: "Wind and solar", value: 2 },
          ],
        },
        {
          title: "2025",
          slices: [
            { label: "Coal", value: 21 },
            { label: "Gas", value: 27 },
            { label: "Hydro", value: 15 },
            { label: "Nuclear", value: 9 },
            { label: "Wind and solar", value: 28 },
          ],
        },
      ],
    },
    minWords: 150,
    suggestedMinutes: 20,
  },
  {
    id: "writing-task1-bottle-process",
    type: "task1",
    title: "How Plastic Bottles Are Recycled",
    kind: "Process diagram",
    prompt:
      "The diagram shows the stages in recycling used plastic bottles into new products. Summarise the information by selecting and reporting the main features of the process.",
    visual: {
      kind: "process",
      caption: "Recycling plastic bottles",
      steps: [
        "Bottles collected from households",
        "Sorted by colour and type",
        "Washed and labels removed",
        "Shredded into small flakes",
        "Flakes melted at high temperature",
        "Melted plastic formed into pellets",
        "Pellets sold to factories",
        "New plastic products made",
      ],
    },
    minWords: 150,
    suggestedMinutes: 20,
  },
  {
    id: "writing-task1-town-map",
    type: "task1",
    title: "Changes to a Town Centre",
    kind: "Map",
    prompt:
      "The maps show a town centre in 2005 and as it is today. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    visual: {
      kind: "map",
      caption: "Town centre, then and now",
      panels: [
        {
          title: "2005",
          items: [
            { label: "Car park", x: 0, y: 0, w: 4, h: 2, tone: "grey" },
            { label: "Market square", x: 4, y: 0, w: 4, h: 3, tone: "sand" },
            { label: "Houses", x: 0, y: 2, w: 4, h: 3, tone: "blue" },
            { label: "Factory", x: 4, y: 3, w: 4, h: 2, tone: "grey" },
            { label: "River", x: 8, y: 0, w: 1, h: 5, tone: "water" },
          ],
        },
        {
          title: "Today",
          items: [
            { label: "Shopping centre", x: 0, y: 0, w: 4, h: 2, tone: "sand" },
            { label: "Pedestrian square", x: 4, y: 0, w: 4, h: 3, tone: "green" },
            { label: "Apartments", x: 0, y: 2, w: 4, h: 3, tone: "blue" },
            { label: "Park", x: 4, y: 3, w: 4, h: 2, tone: "green" },
            { label: "River", x: 8, y: 0, w: 1, h: 5, tone: "water" },
          ],
        },
      ],
    },
    minWords: 150,
    suggestedMinutes: 20,
  },
];

// Rough compass position of a map item on the 9 x 5 grid (north = top).
function mapPosition(i) {
  const cx = i.x + i.w / 2;
  const cy = i.y + i.h / 2;
  const ns = cy < 1.9 ? "north" : cy > 3.1 ? "south" : "";
  const ew = cx < 3 ? "west" : cx > 6 ? "east" : "";
  return [ns, ew].filter(Boolean).join("-") || "centre";
}

// Plain-text description of the visual, sent to the AI evaluator so it can
// check every number, trend, step or change the student reports.
export function taskDataToText(task) {
  const t = task.dataTable;
  if (t) return [t.caption, t.columns.join(" | "), ...t.rows.map((r) => r.join(" | "))].join("\n");
  const v = task.visual;
  if (!v) return null;
  if (v.kind === "line" || v.kind === "bar") {
    return [
      `${v.kind === "line" ? "Line graph" : "Bar chart"}: ${v.caption}`,
      ["", ...v.xLabels].join(" | "),
      ...v.series.map((s) => [s.name, ...s.values].join(" | ")),
    ].join("\n");
  }
  if (v.kind === "pie") {
    return [
      `Pie charts: ${v.caption}`,
      ...v.charts.map((c) => `${c.title}: ${c.slices.map((s) => `${s.label} ${s.value}%`).join(", ")}`),
    ].join("\n");
  }
  if (v.kind === "process") {
    return [`Process diagram: ${v.caption}`, ...v.steps.map((s, i) => `Step ${i + 1}: ${s}`)].join("\n");
  }
  if (v.kind === "map") {
    return [
      `Maps: ${v.caption}`,
      ...v.panels.map((p) => `${p.title}: ${p.items.map((i) => `${i.label} (${mapPosition(i)})`).join(", ")}`),
    ].join("\n");
  }
  return null;
}

export const TASK_TYPE_LABEL = { task1: "Task 1", task2: "Task 2" };
