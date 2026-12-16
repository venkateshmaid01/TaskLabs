TaskLabs – Job Scheduling & Dependency Manager

TaskLabs is a web-based job scheduling application that helps users organize tasks, manage dependencies, and generate a valid execution order using Graph Data Structures and Kahn's Algorithm (Topological Sorting).

The application identifies jobs that are ready to execute, manages task dependencies, and detects circular dependencies that make a valid execution sequence impossible.

🚀 Live Demo

Visit TaskLabs

✨ Features

Job Management: Add and delete jobs dynamically.

Dependency Management: Define prerequisite relationships between jobs.

Workflow Generation: Generate a valid job execution sequence.

Ready Jobs Identification: Identify jobs with no pending prerequisites.

Cycle Detection: Detect circular dependencies and prevent invalid workflows.

Dynamic Dashboard: Track total jobs, dependencies, ready jobs, and the last added job.

Interactive Interface: Navigate between different sections to manage jobs and workflows.

🧠 Algorithms & Data Structures

TaskLabs uses graph-based concepts to solve the job scheduling problem.

Graph Representation

Jobs are represented as vertices (nodes).

Dependencies are represented as directed edges.

An adjacency list is used to represent the graph.

Indegree is maintained to track the number of prerequisites for each job.

Kahn's Algorithm – Topological Sorting

The application uses Kahn's Algorithm to generate a valid execution order.

How it works:

Calculate the indegree of every vertex.

Add all vertices with indegree zero to a queue.

Remove a vertex from the queue and add it to the execution sequence.

Decrease the indegree of its adjacent vertices.

Add newly available zero-indegree vertices to the queue.

Repeat until the queue becomes empty.

If the number of processed vertices is less than the total number of vertices, the graph contains a cycle.

Time Complexity: O(V + E)

Where:

V = Number of jobs (vertices)

E = Number of dependencies (edges)

🛠️ Technologies Used

HTML5

CSS3

JavaScript

Graph Data Structures

Circular Queue

Kahn's Algorithm

📸 Application Sections

Dashboard

Displays an overview of jobs, dependencies, ready jobs, and recently added jobs.

Add Jobs

Allows users to create and manage jobs.

Dependencies

Allows users to establish prerequisite relationships between jobs.

Workflow

Generates a valid execution sequence based on the defined dependencies.

💻 Run Locally

Clone the repository:

git clone https://github.com/venkateshmaid01/TaskLabs.git

Navigate to the project directory:

cd TaskLabs

Open index.html in your browser.

No additional dependencies or installations are required.

📂 Repository

GitHub – TaskLabs

🎯 Purpose

This project was built to apply concepts of Data Structures and Algorithms to a practical problem.

It helped me explore graph representation, dependency management, queue implementation, topological sorting, and cycle detection while developing an interactive web application.

Built with ❤️ using HTML, CSS and JavaScript.
