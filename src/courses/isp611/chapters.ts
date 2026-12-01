import type { Chapter } from "../types";

export const CHAPTERS: Chapter[] = [
  {
    n: 1,
    title: "Introduction to Optimization",
    files: [
      "Lecture Note #1 Introduction to Optimization (1).pdf",
      "Lecture Note #2 Introduction to Optimization.pdf",
    ],
    summary:
      "Introduces optimization, objective functions, constraints, benchmark problems and the main steps involved in solving optimization problems.",
    blocks: [
      {
        k: "h",
        t: "1.1 Introduction to Optimization (Lecture Note 1, slides 6–9)",
      },
      {
        k: "p",
        t: "**Optimization** originates from the Latin word optimus, meaning the best. It involves finding the values of variables that produce the best performance.",
      },
      {
        k: "ul",
        items: [
          "Find the best solution from a set of possible solutions.",
          "Maximize or minimize an objective function.",
          "Satisfy the constraints of the problem.",
          "Improve performance and achieve desirable outcomes.",
        ],
      },
      {
        k: "h",
        t: "1.2 Components of Optimization (Lecture Note 1, slides 7–11)",
      },
      {
        k: "table",
        rows: [
          ["Component", "Description"],
          ["Objective function", "Quantity to maximize or minimize"],
          ["Decision variables", "Variables that determine the solution"],
          ["Constraints", "Conditions or limitations on the solution"],
          ["Optimal solution", "Best solution to the optimization problem"],
        ],
      },
      {
        k: "f",
        t: "Minimize C = f(x)",
        note: "An example of minimizing total cost.",
      },
      {
        k: "f",
        t: "Maximize R = f(x)",
        note: "An example of maximizing revenue.",
      },
      {
        k: "h",
        t: "1.3 Real-World Applications (Lecture Note 1, slides 12–15)",
      },
      {
        k: "table",
        rows: [
          ["Domain", "Application", "Purpose"],
          [
            "Operations management",
            "Supply chain optimization",
            "Reduce costs and improve efficiency",
          ],
          [
            "Manufacturing",
            "Production scheduling",
            "Maximize output and minimize costs",
          ],
          [
            "Transportation",
            "Traffic flow optimization",
            "Reduce travel time and fuel consumption",
          ],
          [
            "Transportation",
            "Transit scheduling",
            "Improve service quality and cost",
          ],
          [
            "Urban planning",
            "Urban design",
            "Optimize land use and infrastructure",
          ],
          [
            "Agriculture",
            "Crop management",
            "Maximize yield and minimize resource use",
          ],
          [
            "Healthcare",
            "Resource allocation",
            "Improve the use of beds, staff and equipment",
          ],
          [
            "Healthcare",
            "Treatment planning",
            "Improve outcomes and reduce side effects",
          ],
        ],
      },
      {
        k: "h",
        t: "1.4 Nature-Inspired Algorithms (Lecture Note 1, slide 16)",
      },
      {
        k: "table",
        rows: [
          ["Algorithm", "Natural inspiration"],
          ["Genetic Algorithm (GA)", "DNA and genetics"],
          ["Particle Swarm Optimization (PSO)", "Birds flying"],
          ["Ant Colony Optimization (ACO)", "Ants"],
          ["Cuckoo Search", "Cuckoo birds"],
          ["Firefly Algorithm (FA)", "Fireflies"],
        ],
      },
      {
        k: "h",
        t: "1.5 Benchmark Functions and Problems (Lecture Note 2, slides 4–6)",
      },
      {
        k: "p",
        t: "**Benchmarking** provides a systematic method for assessing and comparing optimization algorithms.",
      },
      {
        k: "table",
        rows: [
          ["Characteristic", "Benchmark Function", "Benchmark Problem"],
          [
            "Scope",
            "Specific mathematical function",
            "Broader scenario or practical application",
          ],
          [
            "Purpose",
            "Test algorithm performance",
            "Evaluate practical effectiveness",
          ],
          [
            "Complexity",
            "Generally simpler with known solutions",
            "Often more complex with constraints",
          ],
          [
            "Types",
            "Continuous, discrete, unimodal, multimodal",
            "Single-objective, multi-objective, constrained, unconstrained",
          ],
        ],
      },
      {
        k: "ul",
        items: [
          "Rastrigin function",
          "Ackley function",
          "Sphere function",
        ],
      },
      {
        k: "p",
        t: "The **Rastrigin function** is a non-convex, nonlinear and multimodal benchmark function used to evaluate optimization strategies.",
      },
      {
        k: "h",
        t: "1.6 Shortest Path Problem (Lecture Note 2, slides 8–9)",
      },
      {
        k: "p",
        t: "The **Shortest Path Problem (SPP)** aims to find a path between two vertices in a graph while minimizing the total weight of its edges.",
      },
      {
        k: "ul",
        items: [
          "A graph contains nodes and connecting edges.",
          "Each path has an associated cost.",
          "The path with the minimum cost is the shortest path.",
          "A fast solution is desirable.",
          "Exhaustive search can require very high computational time.",
        ],
      },
      {
        k: "h",
        t: "1.7 Travelling Salesman and Vehicle Routing Problems (Lecture Note 2, slides 10–12)",
      },
      {
        k: "p",
        t: "The **Travelling Salesman Problem (TSP)** aims to determine the shortest route that visits every city exactly once and returns to the starting city.",
      },
      {
        k: "p",
        t: "The **Vehicle Routing Problem (VRP)** is another routing benchmark problem. The slides illustrate routing through a student optimal route navigator project using Ant Colony Optimization.",
      },
      {
        k: "h",
        t: "1.8 Scheduling Problems (Lecture Note 2, slides 13–14)",
      },
      {
        k: "p",
        t: "Scheduling problems aim to optimize the utilization of resources such as people, space, time and cost.",
      },
      {
        k: "ul",
        items: [
          "Nurse scheduling",
          "Lecturer timetables",
          "Equipment scheduling",
          "Production planning",
          "Emergency and evacuation planning",
          "Vehicle assignment during evacuation",
        ],
      },
      {
        k: "table",
        rows: [
          ["Constraint", "Meaning", "Example"],
          [
            "Hard constraint",
            "Compulsory requirement",
            "Required number of nurses",
          ],
          [
            "Soft constraint",
            "Desirable requirement",
            "Nurse specialization",
          ],
        ],
      },
      {
        k: "h",
        t: "1.9 Knapsack Problem (Lecture Note 2, slides 15–16)",
      },
      {
        k: "p",
        t: "The **Knapsack Problem** involves selecting a subset of items to maximize total value without exceeding a weight, space or capacity limit.",
      },
      {
        k: "ul",
        items: [
          "Machine loading",
          "Space allocation",
          "Asset optimization",
          "Supply chain loading",
          "Luggage selection",
          "Picnic item selection",
        ],
      },
      {
        k: "h",
        t: "1.10 Four Main Optimization Steps (Lecture Note 2, slide 17)",
      },
      {
        k: "table",
        rows: [
          ["Step", "Description"],
          [
            "1. Problem formulation",
            "Identify objectives, decision variables and constraints",
          ],
          [
            "2. Solution mapping",
            "Design the solution representation",
          ],
          [
            "3. Mathematical or computational optimization",
            "Select and apply an algorithm or technique",
          ],
          [
            "4. Solution",
            "Evaluate solution fitness",
          ],
        ],
      },
      {
        k: "h",
        t: "1.11 Optimization Examples (Lecture Note 2, slides 18–24)",
      },
      {
        k: "ex",
        title: "Picnic item optimization",
        lines: [
          "Identify items that could be brought to a picnic.",
          "Consider quantity, weight, price and priority.",
          "Consider student preferences.",
          "Maximize space utilization.",
          "Minimize weight and cost.",
        ],
      },
      {
        k: "ex",
        title: "Producing the best juice",
        lines: [
          "Identify the characteristics of the juice.",
          "Consider fruit freshness, fruit type, water, sugar, ice and milk.",
          "Represent different combinations as candidate solutions.",
          "Evaluate the quality of candidate solutions.",
        ],
      },
      {
        k: "tip",
        t: "Distinguish the objective from the decision variables and constraints. The objective states what should be optimized.",
      },
    ],
  },
  {
    n: 2,
    title: "Genetic Algorithm and Parameter Setting",
    files: [
      "TOPIC_2_WEEK_3-5_GA(2).pdf",
      "TOPIC_2_GA_ WEEK_6_Parameter Setting.pdf",
      "Penalty_GA.pdf",
    ],
    summary:
      "Explains the biological inspiration, representation, evolutionary operations, fitness evaluation and parameter setting of Genetic Algorithms.",
    blocks: [
      {
        k: "h",
        t: "2.1 Biological Background (Topic 2, slides 2–3)",
      },
      {
        k: "table",
        rows: [
          ["Term", "Meaning"],
          ["Chromosome", "Structure containing genetic information"],
          ["Gene", "Part of a chromosome coding for a property"],
          ["Allele", "Possible form of a gene"],
          ["Locus", "Position of a gene on a chromosome"],
          ["Genotype", "Combination of genes"],
          ["Phenotype", "Physical expression of genes"],
        ],
      },
      {
        k: "p",
        t: "Phenotype can be influenced by environmental factors such as nutrition, temperature and humidity.",
      },
      {
        k: "h",
        t: "2.2 Genetic Algorithm (Topic 2, slides 4–7)",
      },
      {
        k: "p",
        t: "A **Genetic Algorithm (GA)** is a search procedure based on natural selection and genetics. It imitates evolution to search for optimal or near-optimal solutions.",
      },
      {
        k: "ul",
        items: [
          "Developed in the USA during the 1970s.",
          "Early contributors include J. Holland, K. DeJong and D. Goldberg.",
          "Traditionally emphasizes crossover.",
          "Suitable for difficult combinatorial optimization problems.",
          "Can handle continuous and discrete variables.",
          "Can explore large search spaces.",
          "Can handle noisy or incomplete data.",
        ],
      },
      {
        k: "h",
        t: "2.3 GA Applications (Topic 2, slide 6)",
      },
      {
        k: "ul",
        items: [
          "Scheduling and resource allocation",
          "Financial modelling",
          "Portfolio optimization",
          "Robot path planning and control",
          "DNA sequence alignment",
          "Bioinformatics",
          "Enhancement of other algorithms",
        ],
      },
      {
        k: "h",
        t: "2.4 Simple Genetic Algorithm (Topic 2, slides 7–9)",
      },
      {
        k: "ul",
        items: [
          "Generate an initial population of individuals.",
          "Evaluate the fitness of every individual.",
          "Select better individuals for reproduction.",
          "Perform crossover with probability Pc.",
          "Perform mutation with probability Pm.",
          "Repeat until the solution quality is satisfactory.",
        ],
      },
      {
        k: "table",
        rows: [
          ["Component", "Simple GA"],
          ["Representation", "Binary strings"],
          ["Crossover", "N-point or uniform"],
          ["Mutation", "Bitwise bit-flipping"],
          ["Parent selection", "Fitness-proportionate"],
          ["Survivor selection", "Children replace parents"],
          ["Special emphasis", "Crossover"],
        ],
      },
      {
        k: "h",
        t: "2.5 Solution Representation (Topic 2, slides 10–12)",
      },
      {
        k: "p",
        t: "**Encoding** maps a problem solution from phenotype space into genotype space. **Decoding** performs the inverse representation.",
      },
      {
        k: "ul",
        items: [
          "An individual represents a candidate solution.",
          "A chromosome contains genes.",
          "Binary representation uses zeros and ones.",
          "Discrete representation uses discrete values.",
          "Evolutionary operations aim to improve solutions.",
        ],
      },
      {
        k: "ex",
        title: "Binary representation",
        lines: [
          "Example chromosome: 010001.",
          "Each position represents a gene.",
          "The gene values are represented using zero or one.",
        ],
      },
      {
        k: "h",
        t: "2.6 Fitness and Evolutionary Operations (Topic 2, slides 7–9)",
      },
      {
        k: "table",
        rows: [
          ["Operation", "Purpose"],
          ["Fitness evaluation", "Measure candidate solution quality"],
          ["Selection", "Choose individuals for reproduction"],
          ["Crossover", "Combine genetic information from parents"],
          ["Mutation", "Introduce changes into genes"],
          ["Survivor selection", "Determine individuals retained in the population"],
        ],
      },
      {
        k: "h",
        t: "2.7 Constraints and Penalties (Penalty GA, slide 2)",
      },
      {
        k: "p",
        t: "A hard constraint is compulsory. A soft constraint represents a desirable condition that may be associated with a fitness penalty.",
      },
      {
        k: "ex",
        title: "ISP611 class scheduling",
        lines: [
          "Hard constraint: a student must be assigned to an ISP611 class.",
          "Soft constraint: the student prefers the Tuesday 10–12 time slot.",
          "The time preference has a penalty of -50.",
          "The smart classroom preference has a penalty of -20.",
          "Penalties affect the fitness of candidate schedules.",
        ],
      },
      {
        k: "h",
        t: "2.8 Algorithm Parameters (Parameter Setting, slides 3–6)",
      },
      {
        k: "p",
        t: "**Algorithm parameters**, also called strategy parameters, influence the performance of evolutionary algorithms.",
      },
      {
        k: "ul",
        items: [
          "Population size",
          "Mutation operator and probability",
          "Crossover operator and probability",
          "Selection mechanism",
          "Tournament size",
          "Selective pressure",
        ],
      },
      {
        k: "p",
        t: "Good parameter values facilitate good performance. However, appropriate values may change during an evolutionary search.",
      },
      {
        k: "h",
        t: "2.9 Parameter Tuning and Control (Parameter Setting, slides 7–10)",
      },
      {
        k: "table",
        rows: [
          ["Characteristic", "Parameter tuning", "Parameter control"],
          ["Timing", "Before execution", "During execution"],
          ["Alternative name", "Offline", "Online"],
          ["Values", "Fixed before the run", "Updated during the run"],
        ],
      },
      {
        k: "ul",
        items: [
          "Testing parameter combinations can be time-consuming.",
          "Parameters may interact with one another.",
          "Incorrect settings may produce suboptimal performance.",
          "Good initial values may become unsuitable during execution.",
        ],
      },
      {
        k: "h",
        t: "2.10 Types of Parameter Control (Parameter Setting, slides 13–16)",
      },
      {
        k: "table",
        rows: [
          ["Type", "Description"],
          [
            "Deterministic",
            "Changes parameters according to a rule without search feedback",
          ],
          [
            "Adaptive",
            "Changes parameters using feedback from search progress",
          ],
          [
            "Self-adaptive",
            "Encodes parameters into chromosomes so they evolve with solutions",
          ],
        ],
      },
      {
        k: "p",
        t: "Parameter control can affect representation, evaluation functions, variation operators, selection, replacement and population size or topology.",
      },
      {
        k: "ul",
        items: [
          "Environment level",
          "Population level",
          "Individual level",
          "Sub-individual level",
        ],
      },
      {
        k: "h",
        t: "2.11 Exploration and Fine-Tuning (Parameter Setting, slide 9)",
      },
      {
        k: "ul",
        items: [
          "Large mutation steps in early generations help explore the search space.",
          "Small mutation steps in later generations help fine-tune solutions.",
          "Parameter control allows different settings at different search stages.",
        ],
      },
      {
        k: "h",
        t: "2.12 Self-Adaptive GA Experiment (Parameter Setting, slide 12)",
      },
      {
        k: "table",
        rows: [
          ["Parameter", "Experimental setting"],
          ["GA model", "Steady-state"],
          ["Representation", "100-bit string"],
          ["Crossover", "Uniform"],
          ["Crossover probability", "0.5"],
          ["Mutation", "Bit-flip"],
          ["Mutation probability", "0.01"],
          ["Parent selection", "Tournament"],
          ["Survivor selection", "Delete worst two"],
          ["Population size", "100"],
          ["Initialization", "Random"],
        ],
      },
      {
        k: "h",
        t: "2.13 Parameter Setting Considerations (Parameter Setting, slides 17–20)",
      },
      {
        k: "ul",
        items: [
          "Parameters influence search efficiency and effectiveness.",
          "Suitable values depend on the problem and problem instance.",
          "Available search time influences parameter choices.",
          "Parameter control allows appropriate values at different stages.",
          "Parameter tuning requires careful initialization.",
        ],
      },
      {
        k: "tip",
        t: "Remember: deterministic uses a rule, adaptive uses feedback, and self-adaptive encodes parameters in chromosomes.",
      },
    ],
  },
  {
    n: 3,
    title: "Cuckoo Search Algorithm",
    files: ["TOPIC_5_WEEK_11_CUCKOO SEARCH.pdf"],
    summary:
      "Introduces Cuckoo Search, its biological inspiration, nesting assumptions, solution replacement and Lévy flight search mechanism.",
    blocks: [
      {
        k: "h",
        t: "3.1 Introduction (Topic 5, slide 4)",
      },
      {
        k: "p",
        t: "**Cuckoo Search** is a nature-inspired metaheuristic algorithm developed by Yang and Deb in 2009 for nonlinear optimization problems.",
      },
      {
        k: "ul",
        items: [
          "Inspired by cuckoo breeding strategies.",
          "Based on brood parasitism.",
          "Cuckoos lay eggs in the nests of other birds.",
          "Cuckoo eggs may resemble host bird eggs.",
        ],
      },
      {
        k: "h",
        t: "3.2 Cuckoo Survival and Breeding (Topic 5, slide 6)",
      },
      {
        k: "ul",
        items: [
          "Cuckoos place eggs in host nests.",
          "Host birds may discover foreign eggs.",
          "A host may throw away an unfamiliar egg.",
          "A host may abandon its nest.",
          "Undetected cuckoo eggs may survive in host nests.",
          "The slides associate cuckoo optimization with survival, immigration and nesting behaviour.",
        ],
      },
      {
        k: "h",
        t: "3.3 Three Main Assumptions (Topic 5, slide 8)",
      },
      {
        k: "ul",
        items: [
          "Each cuckoo lays one egg at a time and places it in a randomly selected nest.",
          "Nests containing high-quality eggs are carried into the next iteration.",
          "The number of available host nests is usually fixed.",
          "A host discovers an alien egg with a certain probability.",
          "Discovered eggs or abandoned nests can be replaced.",
        ],
      },
      {
        k: "h",
        t: "3.4 Lévy Flight (Topic 5, slides 6–10)",
      },
      {
        k: "p",
        t: "A **Lévy flight** is a random walk in which step lengths follow a probability distribution. Cuckoo Search uses Lévy flights to update solutions.",
      },
      {
        k: "table",
        rows: [
          ["Biological concept", "Optimization interpretation"],
          ["Egg quality", "Solution quality"],
          ["Nest", "Location associated with a candidate solution"],
          ["Surviving egg", "Solution retained for another iteration"],
          ["Alien egg discovery", "Possibility of solution replacement"],
          ["Lévy flight", "Random solution update"],
        ],
      },
      {
        k: "tip",
        t: "Cuckoo Search is associated with brood parasitism, random nests, survival of quality eggs and Lévy flights.",
      },
    ],
  },
  {
    n: 4,
    title: "Firefly Algorithm",
    files: ["TOPIC_6_WEEK_12_FIREFLY ALGORITHM.pdf"],
    summary:
      "Explains the Firefly Algorithm, bioluminescent attraction, brightness, distance, movement, applications and limitations.",
    blocks: [
      {
        k: "h",
        t: "4.1 Optimization Recap (Topic 6, slides 2–3)",
      },
      {
        k: "p",
        t: "Metaheuristic methods use randomness and educated search decisions to improve solutions through exploration and exploitation. They do not guarantee optimality.",
      },
      {
        k: "table",
        rows: [
          ["Constraint", "Description"],
          ["Equality", "A condition requiring equality"],
          ["Inequality", "A condition expressed using inequality"],
          ["Boundary", "Lower and upper limits on variables"],
          ["Hard", "Compulsory requirement"],
          ["Soft", "Optional or desirable requirement"],
        ],
      },
      {
        k: "h",
        t: "4.2 Biological Foundations (Topic 6, slides 4–5)",
      },
      {
        k: "ul",
        items: [
          "Most fireflies produce short, rhythmic flashes.",
          "Firefly attraction involves bioluminescence.",
          "Light-producing organs are called lanterns.",
          "Many adult fireflies can control their light flashes.",
          "Light production is initiated by signals from the central nervous system.",
          "Flash signals may deter potential predators.",
        ],
      },
      {
        k: "h",
        t: "4.3 Introduction to Firefly Algorithm (Topic 6, slide 6)",
      },
      {
        k: "p",
        t: "The **Firefly Algorithm (FA)** was proposed by Xin-She Yang in 2007/2008. It is a stochastic, nature-inspired metaheuristic based on firefly social behaviour.",
      },
      {
        k: "ul",
        items: [
          "Uses a set of candidate solutions.",
          "Uses randomization in its search.",
          "Imitates bioluminescent communication.",
          "Search movement is directed towards brighter positions.",
        ],
      },
      {
        k: "h",
        t: "4.4 Three Main Rules (Topic 6, slide 7)",
      },
      {
        k: "ul",
        items: [
          "All fireflies are considered unisex.",
          "Attractiveness depends on brightness and distance.",
          "If no brighter firefly exists, movement is random.",
          "Light intensity decreases as distance increases.",
          "Brightness is associated with the objective function.",
        ],
      },
      {
        k: "h",
        t: "4.5 Attractiveness and Distance (Topic 6, slides 7–9)",
      },
      {
        k: "f",
        t: "β(r) = β₀ exp(-γr²)",
        note: "Attractiveness decreases with distance.",
      },
      {
        k: "table",
        rows: [
          ["Parameter", "Meaning"],
          ["β", "Attractiveness"],
          ["β₀", "Maximum attractiveness at zero distance"],
          ["γ", "Light absorption coefficient"],
          ["r", "Cartesian distance between fireflies"],
        ],
      },
      {
        k: "h",
        t: "4.6 Firefly Algorithm Workflow (Topic 6, slide 10)",
      },
      {
        k: "ul",
        items: [
          "Initialize parameters and define the objective function.",
          "Generate initial candidate solutions.",
          "Evaluate solution fitness.",
          "Determine light intensity using the objective function.",
          "Define the light absorption coefficient.",
          "Compare fireflies and perform movement.",
          "Evaluate new solutions and update light intensity.",
          "Rank fitness and identify the current best solution.",
          "Repeat until the stopping condition is reached.",
        ],
      },
      {
        k: "h",
        t: "4.7 Applications (Topic 6, slides 11–13)",
      },
      {
        k: "ul",
        items: [
          "Clustering",
          "Object tracking",
          "Engineering optimization",
          "Travelling Salesman Problem",
          "River pollution prediction",
          "Municipal solid waste management",
          "Vehicle routing",
          "Low-noise amplifier design",
          "Congestion cost reduction",
        ],
      },
      {
        k: "p",
        t: "The slides describe research combining Firefly Algorithm with a backpropagation neural network for river pollution prediction.",
      },
      {
        k: "h",
        t: "4.8 Performance and Enhancements (Topic 6, slide 13)",
      },
      {
        k: "ul",
        items: [
          "FA produced desirable alternative solutions in waste management research.",
          "FA outperformed an evolutionary algorithm in the reported rich vehicle routing study.",
          "Reported low-noise amplifier research demonstrated consistency, efficiency and robustness.",
          "Random attraction and neighborhood search strategies were used to balance exploration and exploitation.",
        ],
      },
      {
        k: "h",
        t: "4.9 Limitations (Topic 6, slide 14)",
      },
      {
        k: "ul",
        items: [
          "FA is powerful in local search.",
          "It may become trapped in local optima.",
          "Its global search performance may be limited.",
          "Parameters may remain unchanged during iterations.",
          "Attractiveness and randomization coefficients influence convergence speed and algorithm behaviour.",
        ],
      },
      {
        k: "tip",
        t: "Remember the relationship between brightness, distance and attractiveness. A firefly moves randomly when no brighter firefly is available.",
      },
    ],
  },
];